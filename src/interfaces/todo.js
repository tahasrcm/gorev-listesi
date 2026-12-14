/**
 * Görev (Todo) veri yapısının tanımı.
 * Uygulamadaki tüm görevler bu şekle uyar.
 *
 * @typedef {Object} Todo
 * @property {string}  id         Benzersiz kimlik
 * @property {string}  title      Görev metni
 * @property {'low' | 'medium' | 'high'} priority  Öncelik
 * @property {boolean} completed  Tamamlandı mı?
 * @property {string}  createdAt  Oluşturulma zamanı (ISO tarih)
 */

/** Öncelik seçenekleri: değer, ekranda görünen ad ve rozet rengi */
export const PRIORITIES = {
  high: { label: 'Yüksek', badge: 'bg-red-100 text-red-700' },
  medium: { label: 'Orta', badge: 'bg-amber-100 text-amber-700' },
  low: { label: 'Düşük', badge: 'bg-emerald-100 text-emerald-700' },
};

/** Liste filtreleri */
export const FILTERS = {
  all: 'Tümü',
  active: 'Aktif',
  completed: 'Tamamlanan',
};

/**
 * Yeni bir görev nesnesi oluşturur.
 * @param {string} title
 * @param {Todo['priority']} priority
 * @returns {Todo}
 */
export function createTodo(title, priority = 'medium') {
  return {
    id: crypto.randomUUID(),
    title: title.trim(),
    priority,
    completed: false,
    createdAt: new Date().toISOString(),
  };
}
