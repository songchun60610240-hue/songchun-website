// 防止網站被別人用 iframe 嵌入冒用（GitHub Pages 無法設定 X-Frame-Options）
if (window.top !== window.self) {
  document.documentElement.style.display = 'none';
  try { window.top.location = window.self.location.href; } catch (e) { /* 瀏覽器阻擋跳轉時，頁面保持隱藏 */ }
}
