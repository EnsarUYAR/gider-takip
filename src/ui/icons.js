/** Lucide global olarak CDN'den yüklenir; ikonları yeniden çizer. */
export function refreshIcons() {
  if (window.lucide) window.lucide.createIcons();
}
