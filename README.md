# SQL Injection Vulnerability - Practitioner Scenario

## 🎯 Senaryo

Kullanıcı arama özelliğindeki SQL injection açığını tespit edin ve güvenli hale getirin.

## 📋 Belirtiler

- Arama kutusuna özel karakterler girildiğinde hata oluşuyor
- "' OR '1'='1" gibi inputlar tüm kullanıcıları döndürüyor
- Veritabanı hata mesajları kullanıcıya gösteriliyor

## 🔧 Kurulum

```bash
npm install
```

## 🧪 Test

```bash
npm test
```

## 📝 Göreviniz

1. `src/services/UserSearchService.js` dosyasını inceleyin
2. SQL injection açığını tespit edin
3. Parameterized query kullanarak güvenli hale getirin
4. Lokal'de `npm test` ile testlerin geçtiğinden emin olun
5. Main branch'e Pull Request açın - testler otomatik çalışacak

## 💡 İpucu

- String concatenation ile SQL sorgusu oluşturmak güvenli DEĞİLDİR
- Prepared statements / parameterized queries kullanın
- Input validation ekleyin
- Whitelist yaklaşımı düşünün (sadece izin verilen karakterler)
