(() => {
const $ = (s, g = document) => g.querySelector(s), $$ = (s, g = document) => [...g.querySelectorAll(s)];
const html = document.documentElement, giam = matchMedia('(prefers-reduced-motion:reduce)').matches;
const TINH = giam && !html.classList.contains('bat');
const ng = (a, b) => a + Math.random() * (b - a), kep = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/* nút bật hiệu ứng cho máy đang tắt hiệu ứng hoạt ảnh */
if (giam) {
  const n = $('#hieuUng'); n.hidden = false; html.classList.add('co-nut'); n.textContent = TINH ? 'Bật hiệu ứng' : 'Tắt hiệu ứng';
  n.onclick = () => { try { localStorage.setItem('hieu-ung', TINH ? '1' : '0') } catch (e) {} const u = new URL(location.href); u.searchParams.delete('hieuung'); if (TINH) u.searchParams.set('hieuung', '1'); u.hash = ''; location.href = u.href; };
}

/* đèn nhỏ, bong bóng, hạt */
const rai = (cho, so, f) => { const g = document.createDocumentFragment(); for (let i = 0; i < so; i++) { const e = document.createElement('i'); f(e, i); g.append(e); } cho.append(g); };
const dat = (e, o) => { for (const k in o) e.style.setProperty(k, o[k]); };
const den = (e, i) => dat(e, { left: ng(2, 96) + '%', width: ng(16, 58) + 'px', '--t': ng(18, 38) + 's', '--d': -ng(0, 38) + 's', '--x': ng(-90, 90) + 'px' });
if (!TINH) {
  rai($('#danDen'), 16, den); rai($('#bay'), 14, den);
  rai($('#bong'), 12, e => { const w = ng(26, 92); dat(e, { left: ng(1, 96) + '%', width: w + 'px', height: w + 'px', '--t': ng(16, 32) + 's', '--d': -ng(0, 32) + 's', '--x': ng(-120, 120) + 'px' }); });
  $('#bong').addEventListener('pointerdown', e => { const b = e.target; if (b.tagName !== 'I') return; b.classList.add('no'); setTimeout(() => { b.style.animation = 'none'; b.classList.remove('no'); void b.offsetWidth; b.style.animation = ''; b.style.setProperty('--d', '0s'); }, 600); });
  const K = { 1: [9, 20, 38, -1], 2: [16, 8, 26, -1], 3: [18, 10, 20, 1], 4: [9, 22, 46, -1], 5: [16, 8, 22, -1], 6: [18, 8, 24, -1] };
  $$('.canh').forEach(c => { const [so, a, b, chieu] = K[c.dataset.n]; rai($('.hat', c), so, e => dat(e, { '--l': ng(2, 97) + '%', '--tt': (chieu > 0 ? ng(-6, 50) : ng(45, 100)) + '%', '--w': ng(a, b) + 'px', '--t': ng(8, 17) + 's', '--d': -ng(0, 17) + 's', '--x': ng(-160, 160) + 'px', '--y': chieu * ng(35, 65) + 'vh', '--r': ng(-320, 320) + 'deg' })); });
}

/* lời nhắn trong đèn */
const LOI = [['Breathe. The sky is shared.', 'Bầu trời là của chung, giữ nó trong nhé.'], ['Small things matter.', 'Hạt nhỏ nhất cũng để lại dấu.'], ['Read slowly.', 'Đọc chậm một chút, hiểu sâu hơn một chút.'], ['Leave a lighter footprint.', 'Bước nhẹ hơn trên mặt đất này.'], ['Ask, then check.', 'Hỏi cho rõ, rồi kiểm cho kỹ.'], ['Safe is a kind of love.', 'An toàn cũng là một cách yêu thương.'], ['Keep your light on.', 'Cứ để ngọn đèn của mình sáng.']];
let li = Math.floor(ng(0, LOI.length)); const nhan = $('#nhan'), nutDen = $('#den');
const toe = (cho, x, y, so, tao) => { if (TINH) return; for (let i = 0; i < so; i++) { const e = tao(); const g = ng(0, 6.28), r = ng(120, 460); dat(e, { left: x + 'px', top: y + 'px', '--x': Math.cos(g) * r + 'px', '--y': Math.abs(Math.sin(g)) * r + 120 + 'px', '--s': ng(.5, 1.3), '--r': ng(-20, 20) + 'deg', '--t': ng(2.2, 4) + 's' }); cho.append(e); e.addEventListener('animationend', () => e.remove()); } };
const moLoi = () => { li = (li + 1) % LOI.length; $('.en', nhan).textContent = LOI[li][0]; $('.vi', nhan).textContent = LOI[li][1]; nhan.hidden = true; void nhan.offsetWidth; nhan.hidden = false; const r = nutDen.getBoundingClientRect(); toe($('.san'), r.left + r.width / 2, r.top + r.height / 2, 16, () => { const m = new Image(); m.src = 'assets/img/den-nho.webp'; m.alt = ''; m.className = 'toe'; return m; }); };
const dongLoi = () => { nhan.hidden = true; };
nutDen.onclick = moLoi; $('#nhanTiep').onclick = moLoi; $('#nhanDong').onclick = () => { dongLoi(); nutDen.focus({ preventScroll: true }); };
addEventListener('keydown', e => { if (e.key === 'Escape' && !nhan.hidden) dongLoi(); });

/* chuyển động theo cuộn và chuột: một vòng lặp, chỉ đổi transform */
const L = { nen: $('.nen'), ten: $('.ten'), den: $('.cho-den'), cay: $('.cay'), hien: $('.hien'), m1: $('.m1'), m2: $('.m2') };
const goc = $$('.goc,.goi'), dau = $('#dau'), hop0 = $('#cacCanh'), canhs = $$('.canh'), lops = canhs.map(c => $('.lop', c)), tia = $('.tia-den');
let vh = innerHeight, vw = innerWidth, y = scrollY, mx = 0, my = 0, tx = 0, ty = 0, chay = false, cu = -1;
const lon = matchMedia('screen and (min-width:1180px) and (min-height:680px)');
let mocCanh = [], buoc = 0;
const do_ = () => { vh = innerHeight; vw = innerWidth; const t = hop0.getBoundingClientRect().top + scrollY; mocCanh = lon.matches ? canhs.map((c, i) => t + i * vh * 1.45) : canhs.map(c => c.getBoundingClientRect().top + scrollY); buoc = t; goiVe(); };
const T = (e, x, yy, s = 1) => { e.style.transform = `translate3d(${x.toFixed(1)}px,${yy.toFixed(1)}px,0) scale(${s.toFixed(4)})`; };
const ve = () => {
  chay = false; const dich = scrollY; y += (dich - y) * (TINH ? 1 : .16); mx += (tx - mx) * .07; my += (ty - my) * .07;
  if (Math.abs(dich - y) < .4) y = dich;
  if (!TINH && y < vh * 1.9) {
    const p = kep(y / (vh * .74)), q = p * p;
    T(L.nen, mx * -14, my * -8 + p * vh * .02, 1 + p * .16);
    T(L.ten, mx * 10, my * 6 - p * vh * .2, 1 - p * .06); L.ten.style.opacity = kep(1.5 - p * 1.9);
    T(L.den, mx * 26, my * 14 - q * vh * 1.05, 1 + p * .35);
    T(L.cay, mx * -46 - q * vw * .42, my * -12, 1 + p * .16); T(L.hien, mx * -58 + q * vw * .34, my * -14, 1 + p * .16);
    T(L.m1, mx * -30 - p * 90, -q * vh * .62); T(L.m2, mx * -50 + p * 70, -Math.pow(kep((p - .12) / .88), 1.5) * vh * 1.22);
    const o = kep(1 - p * 3.2); goc.forEach(e => e.style.opacity = o); L.den.style.visibility = p > .98 ? 'hidden' : '';
  }
  if (lon.matches && !TINH) lops.forEach((l, i) => { const d = (y - mocCanh[i]) / vh; if (d > -1.1 && d < 1.6) T(l, mx * -18, my * -10 + d * vh * -.02, 1.02 + Math.abs(d) * .05); });
  if (Math.abs(dich - y) > .3 || Math.abs(tx - mx) + Math.abs(ty - my) > .004) goiVe();
};
const goiVe = () => { if (!chay) { chay = true; requestAnimationFrame(ve); } };
const nav = $('#nav'), bac = $('#bac'), nutBac = $$('a', bac), mucNav = $$('nav a', nav), phan = mucNav.map(a => $(a.hash));
const trangThai = () => {
  const s = scrollY; nav.classList.toggle('dac', s > vh * .7);
  let i = -1; mocCanh.forEach((m, k) => { if (s >= m - vh * .5) i = k; });
  const cuoi = $('#tong-ket').getBoundingClientRect().top < vh * .5; if (cuoi) i = -1;
  bac.classList.toggle('hien-ra', i >= 0);
  if (i !== cu) { cu = i; nutBac.forEach((a, k) => a.classList.toggle('dang', k === i)); canhs.forEach((c, k) => c.classList.toggle('song', k === i)); }
  if (lon.matches) mocCanh.forEach((m, k) => { if (s > m - vh * .55) canhs[k].classList.add('thay'); });
  let v = -1; phan.forEach((p, k) => { if (p.getBoundingClientRect().top < vh * .5) v = k; }); mucNav.forEach((a, k) => a.classList.toggle('dang', k === v));
};
addEventListener('scroll', () => { goiVe(); trangThai(); }, { passive: true });
addEventListener('resize', () => { do_(); trangThai(); }); addEventListener('load', () => { do_(); trangThai(); });
new ResizeObserver(() => { do_(); trangThai(); }).observe($('#gioi-thieu'));
if (matchMedia('(hover:hover)').matches && !TINH) addEventListener('pointermove', e => { tx = e.clientX / vw * 2 - 1; ty = e.clientY / vh * 2 - 1; goiVe(); }, { passive: true });
do_(); trangThai();
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && !lon.matches && e.target.classList.add('thay')), { threshold: .12 }); canhs.forEach(c => io.observe(c));
if (TINH) canhs.forEach(c => c.classList.add('thay'));

/* cảnh xếp chồng nên tự tính chỗ cuộn tới */
const toi = n => scrollTo({ top: mocCanh[n - 1] + 2, behavior: TINH ? 'auto' : 'smooth' });
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#bai-"]'); if (a) { e.preventDefault(); toi(+a.hash.slice(5)); history.replaceState(null, '', a.hash); } });
if (/^#bai-[1-6]$/.test(location.hash)) addEventListener('load', () => setTimeout(() => toi(+location.hash.slice(5)), 60));

/* kính lúp ở Bài 2, tia đèn ở Bài 6 */
const v2 = $('.c2 .vat'), kinh = $('.kinh'), lop2 = $('.c2 .lop');
v2.addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; const r = lop2.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height, w = .15, h = w * r.width / r.height, z = 2.4; kinh.classList.add('mo'); kinh.style.left = (px - w / 2) * 100 + '%'; kinh.style.top = (py - h / 2) * 100 + '%'; const k = kinh.clientWidth, W = r.width * z, H = r.height * z; kinh.style.backgroundSize = W + 'px ' + H + 'px'; kinh.style.backgroundPosition = (k / 2 - px * W) + 'px ' + (k / 2 - py * H) + 'px'; });
v2.addEventListener('pointerleave', () => kinh.classList.remove('mo'));
$('.c6').addEventListener('pointermove', e => { if (TINH) return; const r = $('.c6 .lop').getBoundingClientRect(); const g = Math.atan2(e.clientY - (r.top + r.height * .095), e.clientX - (r.left + r.width * .195)); tia.style.transition = 'transform .5s ease-out'; tia.style.transform = `rotate(${kep(g, -.5, 1.2)}rad)`; });

/* đọc báo cáo ngay trong trang */
const hop = $('#hop'), khoTrang = $('#hopTrang'); let nho = null;
const moBai = n => { const [, ten, so] = BAI[n - 1]; $('#hopTen').textContent = `Bài ${n}: ${ten}`; const p = $('#hopPdf'); p.href = `assets/pdf/bai-${n}.pdf`; p.setAttribute('download', `Nguyen-Que-Tran-Bai-${n}.pdf`);
  $$('.hop-bai button').forEach(b => { const d = +b.dataset.bai === n; b.classList.toggle('dang', d); b.setAttribute('aria-pressed', d); });
  khoTrang.replaceChildren(...Array.from({ length: so }, (_, i) => { const m = new Image(); m.loading = i < 2 ? 'eager' : 'lazy'; m.src = `assets/trang/b${n}-${i + 1}.webp`; m.alt = `Bài ${n}, trang ${i + 1} trên ${so}`; return m; })); khoTrang.scrollTop = 0;
  if (!hop.open) { hop.showModal(); html.style.overflow = 'hidden'; } };
document.addEventListener('click', e => { const b = e.target.closest('[data-bai]'); if (!b) return; const n = +b.dataset.bai; if (hop.contains(b)) return moBai(n); nho = b;
  if (b.classList.contains('vat') && !TINH) { toe(document.body, e.clientX || vw / 2, e.clientY || vh / 2, 18, () => { const s = document.createElement('i'); s.className = 'bung'; return s; }); setTimeout(() => moBai(n), 380); } else moBai(n); });
$('#hopDong').onclick = () => hop.close(); hop.addEventListener('close', () => { html.style.overflow = ''; khoTrang.replaceChildren(); nho && nho.focus({ preventScroll: true }); });
hop.addEventListener('click', e => { if (e.target === hop) hop.close(); });
const xem = $('#xem'); $$('.sp').forEach(b => b.onclick = () => { const m = $('img', xem); m.src = b.dataset.anh; m.alt = $('img', b).alt; xem.showModal(); }); $('#xemDong').onclick = () => xem.close(); xem.addEventListener('click', e => { if (e.target === xem) xem.close(); });

/* thả đèn điều ước, chữ chỉ hiện trên máy người xem */
$('#uoc').addEventListener('submit', e => { e.preventDefault(); const o = $('#uocChu'), c = o.value.trim() || o.placeholder; $$('.den-uoc').forEach(x => x.remove()); $('#uocBao').textContent = `Đèn mang “${c}” đang bay lên.`; o.value = ''; if (TINH) return;
  const d = document.createElement('div'); d.className = 'den-uoc'; const m = new Image(); m.src = 'assets/img/den.webp'; m.alt = ''; const s = document.createElement('span'); s.textContent = c; d.append(m, s); $('#ket').append(d); d.addEventListener('animationend', () => d.remove()); });
})();
