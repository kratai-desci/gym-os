// Turns the <template> in index.html into live screens. sc-if and sc-for are its only two special tags; {{x}} reads what app.js returns.
const {h, render, Fragment} = preact;
const get = (path, ctx) => path.split('.').reduce((o, k) => o == null ? undefined : o[k], ctx);
const fill = (text, ctx) => { const one = text.match(/^\s*\{\{\s*([\w.]+)\s*\}\}\s*$/); return one ? get(one[1], ctx) : text.replace(/\{\{\s*([\w.]+)\s*\}\}/g, (_, p) => get(p, ctx) ?? ''); };
const kids = (node, ctx) => [...node.childNodes].map(n => draw(n, ctx));
function draw(n, ctx) {
  if (n.nodeType === 3) return n.data.trim() || /^ +$/.test(n.data) ? fill(n.data, ctx) : null;
  if (n.nodeType !== 1) return null;
  const tag = n.localName;
  if (tag === 'sc-if') return fill(n.getAttribute('value'), ctx) ? h(Fragment, null, kids(n, ctx)) : null;
  if (tag === 'sc-for') { const as = n.getAttribute('as'); return h(Fragment, null, (fill(n.getAttribute('list'), ctx) || []).map(item => h(Fragment, null, kids(n, {...ctx, [as]: item})))); }
  const props = {};
  for (const {name, value} of n.attributes) {
    const v = fill(value, ctx);
    if (name === 'onclick') props.onClick = v; else if (name === 'onchange') props.onChange = v; else props[name] = v;
  }
  return h(tag, props, kids(n, ctx));
}
