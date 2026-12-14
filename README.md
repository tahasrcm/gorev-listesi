# Görev Listesi (TODO) — React + Tailwind CSS

Web Geliştirme; JavaScript projesi. **React** ve **Tailwind CSS** ile geliştirilmiş, verileri tarayıcının **LocalStorage**'ında saklayan bir görev listesi uygulaması.

🔗 **Canlı Demo (Netlify):** https://gorev-listesi-tahasrcm.netlify.app/

📦 **GitHub:** https://github.com/tahasrcm/gorev-listesi

![Uygulama ekran görüntüsü](screenshots/uygulama.jpg)

## Özellikler

| İşlem        | Nasıl yapılır                                                                 |
|--------------|-------------------------------------------------------------------------------|
| **Ekle**     | Görev metnini yaz, öncelik seç (Yüksek / Orta / Düşük), **Ekle**'ye bas         |
| **Listele**  | Görevler listelenir; **Tümü / Aktif / Tamamlanan** filtreleriyle süzülebilir   |
| **Güncelle** | **Düzenle** (veya göreve çift tıkla) ile metni ve önceliği değiştir; kutucukla tamamlandı olarak işaretle |
| **Sil**      | **Sil** ile görevi kaldır; **Tamamlananları temizle** ile toplu silme         |

Veriler LocalStorage'da tutulduğu için sayfa yenilense de kaybolmaz.

## Kullanılan Teknolojiler

- [React](https://react.dev/) — arayüz kütüphanesi
- [Vite](https://vite.dev/) — geliştirme sunucusu ve derleme aracı
- [Tailwind CSS](https://tailwindcss.com/) — stil
- LocalStorage — veri saklama

## Kurulum ve Çalıştırma

Gereksinim: [Node.js](https://nodejs.org/) 18 veya üzeri.

```bash
npm install      # bağımlılıkları kur
npm run dev      # geliştirme sunucusunu başlat → http://localhost:5173
```

Yayın için derleme:

```bash
npm run build    # dist/ klasörüne derler
npm run preview  # derlenmiş hali yerelde önizler
```

## Klasör Yapısı

```
src/
├── main.jsx                 # Uygulamanın giriş noktası
├── App.jsx                  # Kök bileşen
├── index.css                # Tailwind CSS
├── pages/
│   └── HomePage.jsx         # Ana sayfa: görev durumu ve CRUD fonksiyonları
├── components/
│   ├── TodoForm.jsx         # Görev ekleme formu
│   ├── TodoFilter.jsx       # Filtre düğmeleri
│   ├── TodoList.jsx         # Görev listesi
│   ├── TodoItem.jsx         # Tek görev: tamamla / düzenle / sil
│   └── PrioritySelect.jsx   # Öncelik seçimi
├── interfaces/
│   └── todo.js              # Todo veri yapısı, öncelik ve filtre tanımları
└── hooks/
    └── useLocalStorage.js   # State'i LocalStorage ile senkron tutan hook
```

## Netlify ile Yayına Alma

Projede `netlify.toml` hazırdır (derleme komutu `npm run build`, yayın klasörü `dist`).

- **GitHub ile:** Netlify'da *Add new site → Import an existing project* ile repoyu seç; ayarlar otomatik okunur.
- **Sürükle-bırak:** `npm run build` çalıştır, oluşan `dist` klasörünü [app.netlify.com/drop](https://app.netlify.com/drop) sayfasına sürükle.
