/* ============================================================
   聆听 · 合集页 / 专辑页交互
   依赖：assets/js/base.js（顶栏菜单、滚动状态）
   ============================================================ */

/* ---------- 曲目卡片：单击选中，再单击跳转 ---------- */
/*
  曲目列表里每一行是一个「歌曲卡片」。交互规则：

  1. 单击卡片：选中该卡片（.selected），不跳转。
  2. 已选中的卡片再次单击：跳转到该曲目的单曲页。
  3. 单击别的卡片：选中新的卡片，原来选中的取消选中。
  4. 单击页面其他位置：取消选中。

  曲名本身是普通链接，行为不变（单击直接跳转），方便习惯点链接的用户。

  键盘：卡片可聚焦（tabindex="0"），回车 / 空格与单击等价。
*/

const list = document.querySelector('.col-list');

if (list) {
  /* 找出行内曲名链接的地址，作为跳转目标 */
  function hrefOf(item) {
    const link = item.querySelector('.col-name');
    return link ? link.getAttribute('href') : '';
  }

  function clearSelection() {
    list.querySelectorAll('.col-item.selected').forEach(item => {
      item.classList.remove('selected');
    });
  }

  /* 单击（或回车 / 空格）一个卡片 */
  list.addEventListener('click', e => {
    const item = e.target.closest('.col-item');
    if (!item || !list.contains(item)) return;

    /* 曲名是普通链接，交给浏览器自己跳转 */
    if (e.target.closest('.col-name')) return;

    /* 已在选中态：跳转 */
    if (item.classList.contains('selected')) {
      const href = hrefOf(item);
      if (href) window.location.href = href;
      return;
    }

    /* 未选中：切换选中 */
    clearSelection();
    item.classList.add('selected');
  });

  /* 点击列表以外的地方取消选中 */
  document.addEventListener('click', e => {
    if (list.contains(e.target)) return;
    clearSelection();
  });

  /* 键盘操作：回车 / 空格等同单击 */
  list.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ' && e.key !== 'Spacebar') return;
    const item = e.target.closest('.col-item');
    if (!item || !list.contains(item)) return;
    /* 回车在曲名链接上时保持浏览器默认行为 */
    if (e.target.closest('.col-name')) return;
    e.preventDefault();
    item.click();
  });
}
