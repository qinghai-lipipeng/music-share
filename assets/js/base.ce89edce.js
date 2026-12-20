/* ============================================================
   聆听 · 全站通用交互（顶栏菜单 + 滚动状态）
   各页面只保留自身专有逻辑。
   ============================================================ */

/* ---------- 汉堡菜单 ---------- */
/*
  菜单以覆盖层方式展开：浮在正文之上，不改变页面内容的排布。
  展开时同时显示一层遮罩，点击遮罩或菜单外部区域收起。
*/
const menuBtn = document.getElementById('menuBtn');
const menu = document.getElementById('menu');
const scrim = document.getElementById('menuScrim');

if (menuBtn && menu && scrim) {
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

  /* Esc 收起 */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') setMenu(false);
  });
}

/* ---------- 顶栏滚动状态 ---------- */
const appbar = document.getElementById('appbar');
if (appbar) {
  let ticking = false;
  addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      appbar.classList.toggle('scrolled', scrollY > 4);
      ticking = false;
    });
  }, { passive: true });
}
