(function(){
  const L = CFG.labels || {};
  const m = boot();
  m.innerHTML = `<div class="card">
    <div class="field"><label>${esc(L.text||'')}</label><textarea id="txt" placeholder="${esc(L.ph||'')}" style="min-height:170px"></textarea></div>
    <div class="seg" id="lim">
      <button data-v="280" class="on">X · 280</button><button data-v="160">SMS · 160</button><button data-v="2200">IG · 2.200</button><button data-v="0">∞</button>
    </div>
  </div>
  <div class="card">
    <div class="result"><div class="lbl" id="lbl">${esc(L.chars||'')}</div><div class="big" id="cnt">0</div><div class="sub" id="sub"></div>
      <div class="prog" style="background:rgba(255,255,255,.25);margin-top:10px"><i id="bar" style="background:#fff"></i></div></div>
    <div class="stat" style="margin-top:10px">
      <div class="tile"><b id="nospace">0</b><span>${esc(L.nospace||'')}</span></div>
      <div class="tile"><b id="words">0</b><span>${esc(L.words||'')}</span></div>
      <div class="tile"><b id="lines">0</b><span>${esc(L.lines||'')}</span></div>
    </div>
    <div class="row" style="margin-top:10px"><button class="btn ghost" id="cp">${esc(T('copy'))}</button><button class="btn ghost" id="clr">${esc(T('clear'))}</button></div>
  </div>`;
  let limit = 280;
  $$('#lim button').forEach(b => b.onclick = function(){ $$('#lim button').forEach(x=>x.classList.remove('on')); b.classList.add('on'); limit = +b.dataset.v; upd(); });
  function upd(){
    const t = $('#txt').value, n = Array.from(t).length, nospace = Array.from(t.replace(/\s/g,'')).length;
    const words = t.trim() ? t.trim().split(/\s+/).length : 0, lines = t ? t.split(/\n/).length : 0;
    $('#cnt').textContent = num(n,0); $('#nospace').textContent = num(nospace,0); $('#words').textContent = num(words,0); $('#lines').textContent = num(lines,0);
    const bar = $('#bar'), sub = $('#sub'), big = $('#cnt');
    if(limit > 0){
      const pct = Math.min(100, n / limit * 100), left = limit - n;
      bar.style.width = pct + '%';
      $('#lbl').textContent = (L.limit||'') + ' ' + num(limit,0);
      if(left >= 0){ sub.textContent = num(left,0) + ' ' + (L.left||''); big.style.color = ''; bar.style.background = '#fff'; }
      else { sub.textContent = num(-left,0) + ' ' + (L.over||''); big.style.color = '#ffe4e6'; bar.style.background = '#fecdd3'; }
    } else { bar.style.width = '100%'; $('#lbl').textContent = L.chars || ''; sub.textContent = num(n,0) + ' ' + (L.chars||''); big.style.color = ''; }
  }
  $('#txt').addEventListener('input', upd);
  $('#cp').onclick = () => { if($('#txt').value) copyText($('#txt').value); };
  $('#clr').onclick = () => { $('#txt').value=''; upd(); };
  if(isDemo() && CFG.demoText) $('#txt').value = CFG.demoText;
  upd();
})();
