// Final_A5.csv, Temp nearest each elapsed second, 0–180 s.
const measured = [83.8, 83.8, 83.8, 83.87, 84.03, 84.33, 84.7, 85.2, 85.73, 86.37, 86.97, 87.77, 88.53, 89.33, 90.17, 91.0, 91.87, 92.77, 93.67, 94.5, 95.17, 96.03, 96.93, 97.8, 98.47, 99.33, 100.17, 101.0, 101.77, 102.5, 103.2, 103.9, 104.57, 105.23, 105.83, 106.4, 106.93, 107.3, 107.8, 108.27, 108.77, 109.13, 109.6, 109.97, 110.3, 110.6, 110.9, 111.17, 111.4, 111.6, 111.83, 111.97, 112.13, 112.27, 112.4, 112.5, 112.6, 112.7, 112.77, 112.83, 112.87, 112.9, 112.93, 112.93, 112.93, 112.9, 112.9, 112.87, 112.83, 112.8, 112.77, 112.73, 112.67, 112.63, 112.57, 112.5, 112.43, 112.37, 112.33, 112.23, 112.17, 112.07, 112.03, 111.97, 111.9, 111.83, 111.77, 111.73, 111.67, 111.6, 111.53, 111.47, 111.4, 111.33, 111.27, 111.2, 111.13, 111.07, 111.03, 111.0, 110.97, 110.93, 110.87, 110.83, 110.8, 110.77, 110.73, 110.7, 110.67, 110.63, 110.57, 110.57, 110.53, 110.53, 110.5, 110.5, 110.5, 110.5, 110.5, 110.47, 110.43, 110.4, 110.4, 110.4, 110.37, 110.37, 110.37, 110.37, 110.37, 110.33, 110.33, 110.33, 110.33, 110.33, 110.3, 110.33, 110.33, 110.33, 110.3, 110.3, 110.3, 110.3, 110.33, 110.33, 110.33, 110.33, 110.33, 110.33, 110.3, 110.33, 110.33, 110.33, 110.3, 110.3, 110.3, 110.3, 110.33, 110.33, 110.33, 110.33, 110.37, 110.4, 110.4, 110.37, 110.33, 110.3, 110.3, 110.3, 110.3, 110.3, 110.33, 110.33, 110.33, 110.33, 110.33, 110.33, 110.33, 110.33, 110.33, 110.3, 110.3];
const plot = document.querySelector('#heat canvas');
const ctx = plot.getContext('2d');
const sliders = [...document.querySelectorAll('#heat input')];

function simulate(kp,ki,kd) {
  const temperatures = [measured[0]];
  let previous = 0, integral = 0, pwm = 0;
  for (let t=0; t<180; t++) {
    const recent = temperatures.slice(-3);
    while (recent.length < 3) recent.push(measured[0]);
    const error = 110 - (recent[0]+recent[1]+recent[2])/3;
    if (pwm < 98) integral = Math.min(90,Math.max(0,integral+ki*error));
    pwm = Math.min(100,Math.max(0,kp*error+integral+kd*(error-previous)));
    previous = error;
    const temp = temperatures[t];
    temperatures.push(temp + 1.3*pwm/100 - .012*(temp-72));
  }
  return temperatures;
}

function graph() {
  const gains = sliders.map(input => {
    input.nextElementSibling.value = input.valueAsNumber.toFixed(input.name==='Ki'?3:2);
    return input.valueAsNumber;
  });
  const model = simulate(...gains);
  const w = plot.clientWidth, h = plot.clientHeight, d = devicePixelRatio;
  plot.width = w*d;
  plot.height = h*d;
  ctx.scale(d,d);
  const top = Math.max(120,Math.ceil(Math.max(...model)/10)*10);
  const x = t => 42 + (w-64)*t/180;
  const y = temp => 15 + (h-50)*(top-temp)/(top-70);
  ctx.font = '13px "Inter Tight", sans-serif';
  ctx.fillStyle = '#efeae2';
  ctx.textAlign = 'right';
  for (let temp=70; temp<=top; temp+=10) {
    ctx.fillText(temp+'°F',36,y(temp)+4);
    ctx.strokeStyle = temp===110?'#aaa59e':'#383735';
    ctx.setLineDash(temp===110?[3,4]:[]);
    ctx.beginPath();
    ctx.moveTo(x(0),y(temp));
    ctx.lineTo(x(180),y(temp));
    ctx.stroke();
  }
  ctx.textAlign = 'center';
  for (let t=0;t<=180;t+=w<460?60:30) ctx.fillText(t+' s',x(t),h-10);
  function trace(values,color,dash) {
    ctx.lineWidth = 2;
    ctx.strokeStyle = color;
    ctx.setLineDash(dash);
    ctx.beginPath();
    values.forEach((temp,t) => ctx.lineTo(x(t),y(temp)));
    ctx.stroke();
  }
  trace(measured,'#efeae2',[]);
  trace(model,'#f5c77e',[7,3]);
  document.querySelector('#reading').textContent = 'Simulated at 180 s · '+model[180].toFixed(1)+'°F';
}
sliders.forEach(input => input.oninput = graph);
document.querySelector('#reset').onclick = () => {
  sliders.forEach(input => input.value = input.defaultValue);
  graph();
};
new ResizeObserver(graph).observe(plot);
document.fonts.ready.then(graph);
