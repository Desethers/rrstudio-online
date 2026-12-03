// Non-breaking spaces for the article's visible text, so a line never breaks inside a
// price, a size or a time, nor before French punctuation. Tags, attributes and SVG stay as is.
const NB=' ';
function fix(text,lang) {
  let t=text
    .replace(/\b([Ee])-(?=mail)/g,'$1\u2011')
    .replace(/(\d) (?=\d{3}(?!\d))/g,`$1${NB}`)
    .replace(/(\d) ([×x]) (?=\d)/g,`$1${NB}$2${NB}`)
    .replace(/(\d) (?=(?:€|%|cm\b|mm\b|min\b|h\b|AM\b|PM\b|euros?\b|heures?\b|minutes?\b|secondes?\b))/g,`$1${NB}`);
  if(lang==='fr')t=t.replace(/ (?=[?!:;»])/g,NB).replace(/« /g,`«${NB}`);
  return t;
}
export const typography=(html,lang)=>html
  .split(/(<(?:svg|script|style)\b[\s\S]*?<\/(?:svg|script|style)>|<[^>]+>)/)
  .map((part,i)=>i%2?part:fix(part,lang)).join('');
