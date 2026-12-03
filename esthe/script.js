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
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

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
