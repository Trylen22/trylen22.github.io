// Contact and coil symbols adapted from st-ladder-demo.
const CONTACT_W = 44, COIL_W = 40;
function escapeHtml(s) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function contactSvg(x, y, kind, name) {
  const h = 18;
  const left = x;
  const right = x + CONTACT_W;
  const mid = y;
  const slash =
    kind === "nc"
      ? `<line class="contact-line" x1="${left + 6}" y1="${mid + h / 2}" x2="${right - 6}" y2="${mid - h / 2}" />`
      : "";
  return `
    <line class="wire" x1="${left}" y1="${mid}" x2="${left + 10}" y2="${mid}" />
    <line class="contact-line" x1="${left + 10}" y1="${mid - h / 2}" x2="${left + 10}" y2="${mid + h / 2}" />
    <line class="contact-line" x1="${right - 10}" y1="${mid - h / 2}" x2="${right - 10}" y2="${mid + h / 2}" />
    <line class="wire" x1="${right - 10}" y1="${mid}" x2="${right}" y2="${mid}" />
    ${slash}
    <text class="label" x="${(left + right) / 2}" y="${mid - 14}">${escapeHtml(name)}</text>
  `;
}

function coilSvg(x, y, el) {
  const cx = x + COIL_W / 2;
  const mark =
    el.type === "set" ? "S" : el.type === "reset" ? "R" : "";
  const markText = mark
    ? `<text class="coil-mark" x="${cx}" y="${y + 4}">${mark}</text>`
    : "";
  return `
    <line class="wire" x1="${x}" y1="${y}" x2="${cx - 12}" y2="${y}" />
    <circle class="coil-circle" cx="${cx}" cy="${y}" r="12" />
    ${markText}
    <line class="wire" x1="${cx + 12}" y1="${y}" x2="${x + COIL_W}" y2="${y}" />
    <text class="label" x="${cx}" y="${y - 18}">${escapeHtml(el.name)}</text>
  `;
}

// One Boolean assignment. OR splits branches, AND joins contacts in series.
function parse(source) {
  const match = source.trim().match(/^([a-z_]\w{0,7})\s*:=\s*(.+?)\s*;$/i);
  const reserved = /^(and|or|not|true|false)$/i;
  if (!match || reserved.test(match[1])) throw Error('Enter one assignment ending in a semicolon.');
  const branches = match[2].split(/\s+OR\s+/i).map(branch =>
    branch.split(/\s+AND\s+/i).map(term => {
      const contact = term.match(/^(NOT\s+)?([a-z_]\w{0,7})$/i);
      if (!contact || reserved.test(contact[2])) throw Error('Use tag names up to eight characters and AND, OR or NOT.');
      return {name:contact[2],type:contact[1]?'nc':'no'};
    })
  );
  if (branches.length>4 || branches.some(b=>b.length>4)) throw Error('Use up to four parallel branches with four contacts each.');
  return {branches,coil:{name:match[1],type:'coil'}};
}

function rung({branches,coil}) {
  const join = 32 + Math.max(...branches.map(b=>b.length))*80;
  const bottom = 46+(branches.length-1)*62;
  const mid = (46+bottom)/2;
  let body = `<path d="M10 12 V${bottom+25} M${join+90} 12 V${bottom+25}
    M10 ${mid} H32 M32 46 V${bottom} M${join} 46 V${bottom}
    M${join} ${mid} h25 m40 0 h25"/>`;
  branches.forEach((branch,i) => {
    const y = 46+i*62;
    let end = 32;
    branch.forEach((el,j) => {
      const x = 50+j*80;
      body += `<path d="M${end} ${y} H${x}"/>` + contactSvg(x,y,el.type,el.name);
      end = x+CONTACT_W;
    });
    body += `<path d="M${end} ${y} H${join}"/>`;
  });
  return `<svg viewBox="0 0 ${join+100} ${bottom+40}" aria-hidden="true">${body}${coilSvg(join+25,mid,coil)}</svg>`;
}
const editor = document.querySelector('#st');
const drawing = document.querySelector('#rung');
function update() {
  try {
    const logic = parse(editor.value);
    drawing.innerHTML = rung(logic);
    drawing.setAttribute('aria-label',logic.branches.map(b=>b.map(el=>
      (el.type==='nc'?'Normally closed ':'Normally open ')+el.name).join(' in series with ')
    ).join(' in parallel with ')+' driving '+logic.coil.name);
    drawing.role = 'img';
  } catch (error) {
    drawing.removeAttribute('aria-label');
    drawing.role = 'status';
    drawing.textContent = error.message;
  }
}
editor.oninput = update;
document.querySelectorAll('#logic button').forEach(btn => btn.onclick = () => {
  editor.value = btn.value;
  update();
});
update();
