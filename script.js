// ① トップ画像:3秒ごとに次の写真へ
const slides = document.querySelectorAll('.slide');
let now = 0;
setInterval(() => {
  slides[now].classList.remove('on');
  now = (now + 1) % slides.length;
  slides[now].classList.add('on');
}, 3000);

// ② ハンバーガーメニューの開閉(リンクを押したら閉じる)
const burger = document.querySelector('.burger');
const nav = document.getElementById('nav');
burger.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
const links = [...nav.querySelectorAll('a')];
const setCurrent = id => links.forEach(a => a.classList.toggle('current', a.getAttribute('href') === '#' + id));
links.forEach(a => a.addEventListener('click', () => {
  setCurrent(a.getAttribute('href').slice(1));
  setTimeout(() => nav.classList.remove('open'), 300); // 線が見えるように少しだけ待ってから閉じる
}));

// ③ 写真ファイルがまだ無いときは、やわらかい色の枠だけ表示する
document.querySelectorAll('img').forEach(img =>
  img.addEventListener('error', () => img.remove()));

// ④ 託児の写真:同じ写真をもう1セット並べて、切れ目なくゆっくり流す(CSSで動かしています)
const scroller = document.querySelector('.scroller');
if (scroller) {
  const track = document.createElement('div');
  track.className = 'track';
  [...scroller.children].forEach(item => track.appendChild(item));
  [...track.children].forEach(item => {
    const copy = item.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    copy.querySelectorAll('img').forEach(img => img.addEventListener('error', () => img.remove()));
    track.appendChild(copy);
  });
  scroller.appendChild(track);
}
// ⑤ スクロールで見ているセクションのメニューに線を出す
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) setCurrent(e.target.id); });
}, { rootMargin: '-40% 0px -55% 0px' });
links.forEach(a => {
  const target = document.querySelector(a.getAttribute('href'));
  if (target) io.observe(target);
});