# Tozburun Lab

Tozburun Lab web sitesi; React, Vite, Express ve TypeScript kullanılarak geliştirilmiştir. Frontend ve backend aynı geliştirme sunucusu üzerinden çalışır.

## Gereksinimler

- Node.js 20 veya üzeri
- npm (Node.js ile birlikte gelir)
- İsteğe bağlı: Bun

## Windows'ta local çalıştırma

PowerShell veya VS Code terminalinde proje klasörüne gidin:

```powershell
cd C:\Users\dogapirci\Downloads\tozburun_damla
```

Bağımlılıkları kurun:

```powershell
npm.cmd install
```

Ortam değişkenlerini oluşturun. İlk kurulumda `.env.example` dosyasını `.env` olarak kopyalamanız yeterlidir:

```powershell
Copy-Item .env.example .env
```

Temel siteyi çalıştırmak için zorunlu bir API anahtarı yoktur. İsteğe bağlı entegrasyonları kullanacaksanız ilgili değişkenleri `.env` dosyasına ekleyin. Gizli bilgileri Git'e göndermeyin.

Geliştirme sunucusunu başlatın:

```powershell
npm.cmd run dev
```

Tarayıcıdan <http://localhost:3000> adresini açın. Sunucuyu durdurmak için `Ctrl+C` tuşlarına basın.

## Faydalı komutlar

```powershell
# TypeScript kontrolü
npm.cmd run lint

# Production derlemesi
npm.cmd run build

# Production derlemesini local önizleme
npm.cmd run preview
```

PowerShell execution policy nedeniyle `npm` engellenirse `npm.cmd` kullanın.

## İsteğe bağlı ortam değişkenleri

`.env.example` dosyasında tüm değişkenlerin açıklaması bulunur:

- `ADMIN_ACCESS_TOKEN`: `/admin` içerik yönetimi için giriş token'ı
- `LINKEDIN_ACCESS_TOKEN`: LinkedIn kurum API senkronizasyonu
- `INSTAGRAM_ACCESS_TOKEN` ve `INSTAGRAM_USER_ID`: Instagram Graph API senkronizasyonu
- `YOUTUBE_API_KEY`: YouTube API üzerinden zengin metadata
- `PORT`: Sunucu portu; varsayılan değer `3000`

API anahtarları olmadan da site yerel verilerle çalışır. Admin panelini denemek için `.env` içine `ADMIN_ACCESS_TOKEN` yazın, uygulamayı yeniden başlatın ve `/admin` adresini açın.

## Sorun giderme

- `EADDRINUSE` hatasında 3000 portunu kullanan işlemi kapatın veya `.env` içine farklı bir `PORT` yazın.
- Bağımlılık kurulumu sonrası sorun yaşarsanız `node_modules` klasörünü silip `npm.cmd install` komutunu yeniden çalıştırın.
- LinkedIn, Instagram ve YouTube sonuçları API anahtarlarının geçerli olmasına ve servis limitlerine bağlıdır.

## Proje yapısı

- `src/`: React arayüzü, sayfalar ve bileşenler
- `server.ts`: Express + Vite sunucusu ve API uçları
- `server/`: CMS ve dış servis entegrasyonları
- `public/`: statik dosyalar
- `tests/`: doğrulama scriptleri
