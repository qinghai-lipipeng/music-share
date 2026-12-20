/* ============================================================
   聆听 · 单曲页交互
   ============================================================ */

/* ---------- 汉堡菜单 ---------- */
/*
  菜单以覆盖层方式展开：浮在正文之上，不改变页面内容的排布。
  展开时同时显示一层遮罩，点击遮罩或菜单外部区域收起。
*/
const menuBtn = document.getElementById('menuBtn');
const menu = document.getElementById('menu');
const scrim = document.getElementById('menuScrim');
const menuItems = [...menu.querySelectorAll('a')];

function setMenu(open){
  menuBtn.classList.toggle('open', open);
  menu.classList.toggle('open', open);
  scrim.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? '收起菜单' : '展开菜单');

  /* 展开时菜单项依次浮现；收起时取消延迟，整组一起淡出 */
  menuItems.forEach((a, i) => {
    a.style.transitionDelay = open ? `${i * 40 + 50}ms` : '0ms';
  });
}
menuBtn.addEventListener('click', () => setMenu(!menuBtn.classList.contains('open')));

/* 点击遮罩收起 */
scrim.addEventListener('click', () => setMenu(false));

/* 点击菜单外的任意区域收起 */
document.addEventListener('click', e => {
  if (!menuBtn.classList.contains('open')) return;
  if (menu.contains(e.target) || menuBtn.contains(e.target)) return;
  setMenu(false);
});

/* ---------- 顶栏滚动状态 ---------- */
const appbar = document.getElementById('appbar');
let ticking = false;
addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    appbar.classList.toggle('scrolled', scrollY > 4);
    ticking = false;
  });
}, { passive: true });

/* ---------- 网易云外链播放卡片 ---------- */
/*
  说明：
  - 必须使用绝对 https 地址。协议相对地址（//music.163.com/...）在本地以
    file:// 打开时会被解析成 file://music.163.com/...，导致播放器加载失败。
  - auto=0：交由用户点击 ▶ 触发。播放器首次点击会先异步取音频地址，
    该回调不在用户手势的同步栈内，容易被自动播放策略拦截而静默失败，
    因此配合 iframe 上的 allow="autoplay" 权限委托放行。
*/
const SONG_ID = '3471837786';
const playerFrame = document.getElementById('playerFrame');
const playerBox = document.getElementById('playerBox');

playerFrame.addEventListener('load', () => {
  const src = playerFrame.getAttribute('src');
  if (!src || src === 'about:blank') return;
  playerBox.classList.add('ready');
});

playerFrame.src =
  `https://music.163.com/outchain/player?type=2&id=${encodeURIComponent(SONG_ID)}&auto=0&height=66`;

/* 点击时把焦点送进 iframe，延长有效的用户激活窗口 */
document.querySelector('.player-card').addEventListener('pointerdown', e => {
  try { playerFrame.focus(); } catch (err) {}
}, { passive: true });
