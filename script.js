// Live build counter
let count = 48291;
setInterval(() => {
  count += Math.floor(Math.random() * 3) + 1;
  document.getElementById('build-count').textContent = count.toLocaleString();
}, 2000);
 
// Terminal animation
const lines = [
  { type: 'prompt', text: 'forge deploy --prod' },
  { type: 'output', text: '  Detecting framework... Next.js 15.1', class: '' },
  { type: 'output', text: '  Resolving dependencies... ✓ cached', class: 'success' },
  { type: 'output', text: '  Running build... ', class: '' },
  { type: 'output', text: '  ✓ Build complete in 3.2s', class: 'success' },
  { type: 'output', text: '  Uploading to edge... 180 PoPs', class: '' },
  { type: 'output', text: '  ✓ Deployed to production', class: 'success' },
  { type: 'output', text: '  ✓ https://myapp.forge.app', class: 'success' },
  { type: 'output', text: '', class: '' },
  { type: 'output', text: '  Total time: 0.8s  ↑ 4.2min faster than before', class: 'warn' },
  { type: 'prompt', text: '' },
];
 
const term = document.getElementById('terminal');
let idx = 0;
 
function addLine() {
  if (idx >= lines.length) {
    idx = 0;
    setTimeout(() => { term.innerHTML = ''; addLine(); }, 3000);
    return;
  }
  const l = lines[idx++];
  const div = document.createElement('div');
  div.className = 'line ' + (l.class || '');
  div.style.animationDelay = '0s';
  if (l.type === 'prompt') {
    div.innerHTML = `<span class="prompt">$</span><span class="cmd"> ${l.text}</span>${idx === lines.length ? '<span class="cursor-blink"></span>' : ''}`;
  } else {
    div.innerHTML = `<span>${l.text}</span>`;
  }
  term.appendChild(div);
  term.scrollTop = term.scrollHeight;
  setTimeout(addLine, l.type === 'prompt' ? 600 : 300);
}
setTimeout(addLine, 800);
