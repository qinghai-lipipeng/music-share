/* ============================================================
   聆听 · 单曲页交互
   依赖：assets/js/base.js（顶栏菜单、滚动状态）
   ============================================================ */

/* ---------- 网易云外链播放卡片 ---------- */
/*
  说明：
  - 必须使用绝对 https 地址。协议相对地址（//music.163.com/...）在本地以
    file:// 打开时会被解析成 file://music.163.com/...，导致播放器加载失败。
  - auto=0：交由用户点击 ▶ 触发。播放器首次点击会先异步取音频地址，
    该回调不在用户手势的同步栈内，容易被自动播放策略拦截而静默失败，
    因此配合 iframe 上的 allow="autoplay" 权限委托放行。
  - Song ID 写在 iframe 的 data-song-id 上，各单曲页互不影响，
    共用本文件即可，无需再改常量。
*/
const playerFrame = document.getElementById('playerFrame');
const playerBox = document.getElementById('playerBox');

if (playerFrame && playerBox) {
  const songId = playerFrame.getAttribute('data-song-id');

  playerFrame.addEventListener('load', () => {
    const src = playerFrame.getAttribute('src');
    if (!src || src === 'about:blank') return;
    playerBox.classList.add('ready');
  });

  if (songId) {
    playerFrame.src =
      `https://music.163.com/outchain/player?type=2&id=${encodeURIComponent(songId)}&auto=0&height=66`;
  }

  /* 点击时把焦点送进 iframe，延长有效的用户激活窗口 */
  const card = document.querySelector('.player-card');
  if (card) {
    card.addEventListener('pointerdown', () => {
      try { playerFrame.focus(); } catch (err) {}
    }, { passive: true });
  }
}
