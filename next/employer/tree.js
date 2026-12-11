const tree = document.querySelector('.tree');
const samples = [[65,62],[58,31],[28,24]];
const options = [...tree.querySelectorAll('.examples button')];
const edges = tree.querySelectorAll('path');
const nodes = tree.querySelectorAll('g:last-child text');
let selected = 0;
function show(index, animate) {
  selected = index;
  const [first,second] = samples[index];
  const end = first<=50 ? 1 : second<=50 ? 3 : 4;
  const path = end===1 ? [nodes[0],edges[0],nodes[1]] :
    [nodes[0],edges[1],nodes[2],edges[end-1],nodes[end]];
  options.forEach((btn,i) => btn.setAttribute('aria-pressed',i===index));
  for (const item of [...edges,...nodes]) {
    item.getAnimations().forEach(a=>a.cancel());
    item.classList.toggle('lit',path.includes(item));
  }
  if (animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    path.forEach((item,i)=>item.animate([{opacity:.15},{opacity:1}],{duration:370,delay:i*330,fill:'backwards'}));
  }
  tree.querySelector('[role=status]').textContent =
    (end===1?first:first+' then '+second)+' · '+nodes[end].textContent;
}
options.forEach((button,i) => button.onclick = () => show(i,true));
tree.querySelector('#play').onclick = () => show(selected,true);
show(0,false);
