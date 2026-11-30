// Auger shop stok/alis okuyucu (2026-11-30). Burak'in Chrome'unda augershop.ro oturumu acik, ayni sekmede calistir.
// Kullanim: kodlari ver -> window.__agRun(['M611861','75244',...]); bitince window.__agOut = {kod:{buc,net,pid,fac}}
// Her kod icin 1 arama sayfasi (/selectare-produse/client/cod-produs/<kod>), urun sayfasi acilmaz. 2.5-4 sn ara.
// ALIS FIYATI (net) sadece senkron icin okunur, paylasilan dosyalara yazilmaz.
window.__agParse = h => {
  const d = new DOMParser().parseFromString(h, 'text/html'); const out = [];
  for (const c of d.querySelectorAll('span.code')) {
    let e = c; for (let i = 0; i < 6; i++) { e = e.parentElement; if (e.querySelector('a.title') && e.querySelector('.labels')) break; }
    let p = e; for (let i = 0; i < 3; i++) { if (p.querySelector('.old-price')) break; p = p.parentElement; }
    const lab = ((e.querySelector('.labels') || {}).innerText || '').replace(/\s+/g, ' ');
    const buc = /nu este/i.test(lab) ? 0 : />\s*9/.test(lab) ? 10 : +((lab.match(/RO\s*(\d+)/) || [])[1] || 0);
    const net = parseFloat(((p.querySelector('.old-price') || {}).textContent || '').replace(/[^\d.]/g, '')) || null;
    out.push({ code: c.textContent.trim(), fac: ((e.querySelector('span.factory') || {}).textContent || '').trim(), buc, net, pid: ((e.querySelector('a.title') || {}).getAttribute?.('href') || '').replace('/product/', '') });
  }
  return out;
};
window.__agRun = async (codes) => {
  window.__agOut = window.__agOut || {}; window.__agSt = '';
  const n = s => (s || '').toUpperCase().replace(/[^0-9A-Z]/g, '');
  for (const k of codes) {
    if (__agOut[k]) continue;
    const r = await fetch('/selectare-produse/client/cod-produs/' + encodeURIComponent(k.replace(/\//g, '-slash-')));
    if (r.status !== 200) { __agSt = 'HTTP ' + r.status; return; }
    const h = await r.text(); if (/type=.password/.test(h)) { __agSt = 'LOGOUT'; return; }
    const m = __agParse(h).filter(x => n(x.code) === n(k));
    __agOut[k] = m.length ? m[0] : { buc: 0, net: null, yok: 1 };
    __agSt = Object.keys(__agOut).length + '/' + codes.length;
    await __ws(2500 + Math.random() * 1500);
  }
  __agSt += ' DONE';
};
'auger-stok hazir';
