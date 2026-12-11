const demo = document.querySelector('.comparison');
const modes = demo.querySelectorAll('button');
const drawing = demo.querySelector('.drawing');
const caption = demo.querySelector('blockquote');
const explanations = demo.querySelectorAll('[role=status] p');

modes.forEach((button, index) => {
  button.onclick = () => {
    modes.forEach(mode => mode.setAttribute('aria-pressed', mode === button));
    drawing.hidden = button.value === 'caption';
    caption.hidden = !drawing.hidden;
    drawing.classList.toggle('detail', button.value === 'detail');
    explanations.forEach((text, i) => text.hidden = i !== index);
  };
});

const pipeline = document.querySelector('.pipeline');
const stages = [...pipeline.querySelectorAll('li button')];
const play = pipeline.querySelector('#trace');
const status = pipeline.querySelector('[role=status]');
let timer;
let current = -1;

function select(index) {
  current = index;
  stages.forEach((stage, i) => {
    if (index === i) stage.setAttribute('aria-current', 'step');
    else stage.removeAttribute('aria-current');
    stage.parentElement.classList.toggle('passed', i < index);
  });
  status.textContent = `${index + 1} / ${stages.length} · ${stages[index].textContent}`;
}

function pause() {
  clearInterval(timer);
  timer = null;
  pipeline.classList.remove('playing');
  play.textContent = current === stages.length - 1 ? 'Replay pipeline' : 'Resume';
}

stages.forEach((button, index) => {
  button.onclick = () => {
    select(index);
    pause();
  };
});

play.onclick = () => {
  if (timer) return pause();
  if (current === stages.length - 1) current = -1;
  if (current < 0) select(0);
  play.textContent = 'Pause';
  pipeline.classList.add('playing');
  timer = setInterval(() => {
    select(current + 1);
    if (current === stages.length - 1) pause();
  }, 3600);
};

// Draw from the displayed results so the chart and accessible table agree.
function bar(values) {
  const track = document.createElement('div');
  track.className = 'distribution';
  track.setAttribute('aria-hidden', 'true');
  for (const value of values) {
    const segment = document.createElement('span');
    segment.style.width = value + '%';
    track.append(segment);
  }
  return track;
}

for (const result of document.querySelectorAll('.benchmarks strong')) {
  const score = result.textContent;
  const [low, high] = score.split('–').map(parseFloat);
  const width = score === '30/30' ? 100 : low;
  result.parentElement.append(bar(high ? [width, high-low] : [width]));
}

for (const row of document.querySelectorAll('.outcomes tbody tr')) {
  const values = [...row.cells].slice(1).map(cell => parseFloat(cell.textContent));
  const chart = row.parentElement.insertRow(row.sectionRowIndex + 1);
  chart.setAttribute('aria-hidden', 'true');
  const cell = chart.insertCell();
  cell.colSpan = 4;
  cell.append(bar(values));
}
