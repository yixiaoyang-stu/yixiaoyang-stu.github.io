const plot=document.getElementById('wave');
const buttons=document.querySelectorAll('[data-rate]');
function draw(rate) {
  const base=rate===14?5:9;
  const point=(t,f)=>[10+580*t,72-57*Math.cos(2*Math.PI*f*t)];
  const path=(f)=>Array.from({length:481},(_,i)=>point(i/480,f).map(v=>v.toFixed(2)).join(',')).join(' ');
  plot.innerHTML='<defs><pattern id="grid" x="10" width="58" height="36" patternUnits="userSpaceOnUse"><path d="M58 0H0V36" fill="none" stroke="#3b4566" stroke-width="1"/></pattern></defs><rect width="600" height="144" fill="url(#grid)"/>'+
   '<polyline fill="none" stroke="#69e3d2" stroke-width="3.2" points="'+path(9)+'"/>'+
   '<polyline fill="none" stroke="#b7baff" stroke-width="2.5" stroke-dasharray="6 4" points="'+path(base)+'"/>'+
   Array.from({length:rate+1},(_,i)=>{const [x,y]=point(i/rate,9);return '<circle cx="'+x+'" cy="'+y+'" r="4.4" fill="#ffcc83"/>'}).join('');
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.rate===rate)));
  document.getElementById('legend').textContent='基带 '+base+' Hz';
  document.getElementById('result').textContent=rate===14?'每秒采样 14 次，9 Hz 与 5 Hz 的余弦波在采样点处重合。':'每秒采样 20 次，采样率超过 18 Hz，重建波形与原波形重合。';
}
buttons.forEach(b=>b.addEventListener('click',()=>draw(+b.dataset.rate)));
draw(14);
