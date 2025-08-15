Harika\! Bu HTML, CSS ve JavaScript kodları, Kodluyoruz'un JavaScript bölümündeki bir ödev projesi olan **kişiselleştirilmiş bir dijital saat uygulaması** oluşturuyor gibi görünüyor.

Daha önceki isteklerine uygun olarak, bu projen için de kapsamlı bir README.md taslağı hazırladım:

---

# Dijital Saat Uygulaması (Kodluyoruz Javascript Ödevi) ⏰

Bu proje, JavaScript kullanarak geliştirilmiş basit ama işlevsel bir dijital saat uygulamasıdır. Kullanıcıdan alınan adı soyadı ekranda gösterirken, anlık saat, dakika, saniye ve gün bilgisi gerçek zamanlı olarak güncellenir. HTML ve CSS ile Bootstrap kütüphanesi kullanılarak tasarlanmıştır.

## Canlı Demoya Ulaşmak İçin

📌 https://canbozv5.github.io/jsclock 📌

## Uygulamanın Ufak Bir Önizlemesi

![Web sitesinin önizlemesi](img/preview.png)

---

## İçindekiler

- [Genel Bakış](#genel-bakış)
- [Özellikler](#özellikler)
- [Kullanılan Teknolojiler](#kullanılan-teknolojiler)
- [Sayfalar ve Bölümler](#sayfalar-ve-bölümler)
- [Katkıda Bulunma](#katkıda-bulunma)
- [İletişim](#i̇letişim)

---

## Genel Bakış

Bu proje, bir web sayfasında interaktif bir dijital saat ve kullanıcıya özel hoş geldin mesajı görüntüleyen basit bir uygulamadır. Sayfa yüklendiğinde kullanıcıdan adını ve soyadını isteyen bir pop-up (prompt) ile başlar ve alınan bu bilgi ekrana yazdırılır. Anlık zaman ve gün bilgisi her saniye güncellenerek dinamik bir kullanıcı deneyimi sunar. Kodluyoruz Frontend Web Development Patikası'nın Javascript bölümü 1. Ödevi kapsamında geliştirilmiştir.

## Özellikler

- **Kişisel Hoş Geldin Mesajı:** Uygulama açıldığında kullanıcıdan adını ve soyadını isteyerek kişiselleştirilmiş bir karşılama metni sunar.
- **Gerçek Zamanlı Dijital Saat:** Saat, dakika ve saniye bilgilerini doğru formatta (örn: 14:30:55) anlık olarak gösterir.
- **Gün Bilgisi:** Mevcut günü (örn: Perşembe) saatle birlikte görüntüler.
- **Dinamik Güncelleme:** Saat ve gün bilgisi her saniye otomatik olarak güncellenir.
- **Basit ve Temiz Tasarım:** Bootstrap ve özel CSS ile biçimlendirilmiş, okunaklı ve sade bir arayüze sahiptir.
- **Kodluyoruz Logo Entegrasyonu:** Kodluyoruz logosu ile projenin kaynağı belirtilmiştir.

## Kullanılan Teknolojiler

- **HTML5:** Sayfa yapısının iskeletini oluşturmak için.
- **CSS3:** Sayfaların stil ve düzenini sağlamak için (`style.css` dosyası).
- **JavaScript (ES6+):** Saat ve tarih işlemlerini yönetmek, kullanıcı girişini almak ve DOM manipülasyonu için (`clock.js` dosyası).
  - `window.prompt()`: Kullanıcıdan bilgi almak için.
  - `Date` Objesi: Anlık tarih ve saat bilgisini almak için.
  - `toLocaleTimeString()`, `toLocaleDateString()`: Saat ve gün bilgilerini lokal formatta biçimlendirmek için.
  - `setInterval()`: Saati her saniye güncellemek için.
- **Bootstrap 4.6.0:** Temel UI bileşenleri ve responsive tasarım için (CDN üzerinden).

## Çalışma Mantığı / Dosya Yapısı

Proje, üç ana dosyadan oluşur ve birbirleriyle entegre çalışır:

1.  **`index.html`:** Uygulamanın temel HTML yapısını barındırır.

    - `<head>` bölümünde `style.css` ve Bootstrap CSS kütüphanesi linklenir.
    - `<body>` içinde Kodluyoruz logosu, "Merhaba, _Adınız Soyadınız_\! Hoş geldin\!" metni (`namesurname` id'si ile), dijital saat (`myClock` id'si ile) ve açıklama metni bulunur.
    - En altta `<script src="clock.js"></script>` etiketi ile JavaScript dosyası içeri alınır. Bu sayede HTML içeriği yüklendikten sonra JavaScript kodu çalışır.

2.  **`style.css`:** Uygulamanın görsel stilini tanımlar.

    - `#body` id'si ile tüm sayfa için degrade (gradient) bir arka plan ve minimum yükseklik ayarlanır.
    - `.clock`, `.text1` ve `.text2` sınıfları için metin hizalama, renk (turuncu), font büyüklüğü ve harf aralığı gibi özel stil tanımlamaları içerir.
    - `img` etiketi için üst boşluk ve genişlik ayarları mevcuttur.

3.  **`clock.js`:** Uygulamanın dinamik işlevselliğini sağlar.

    - `window.prompt()` ile kullanıcıdan adı ve soyadı alınır ve `namesurname` id'li HTML elemanına yazdırılır.
    - `updateClockAndDate()` fonksiyonu tanımlanmıştır. Bu fonksiyon, `Date` objesini kullanarak anlık saat, dakika, saniye ve gün bilgisini `tr-TR` (Türkçe) formatında alır.
    - Alınan saat ve gün bilgisi, `myClock` id'li HTML elemanının içeriğine dinamik olarak yerleştirilir.
    - `updateClockAndDate()` fonksiyonu bir kez çağrılarak sayfa yüklendiğinde ilk gösterim yapılır.
    - `setInterval(updateClockAndDate, 1000)` komutu ile `updateClockAndDate` fonksiyonu her 1000 milisaniyede (1 saniyede) bir tekrar çalıştırılarak saatin gerçek zamanlı olarak güncellenmesi sağlanır.

## Katkıda Bulunma

Projeye katkıda bulunmak isterseniz, lütfen aşağıdaki adımları izleyin:

1.  Bu depoyu (repository) **fork edin**.
2.  Yeni bir dal (branch) oluşturun: `git checkout -b feature/AmazingFeature`
3.  Değişikliklerinizi yapın ve commit edin: `git commit -m 'Add some AmazingFeature'`
4.  Dalı push edin: `git push origin feature/AmazingFeature`
5.  Bir **Pull Request (PR)** oluşturun.

## İletişim

Can BOZ - [LinkedIn Profilin](https://www.linkedin.com/in/emrecanboz)
