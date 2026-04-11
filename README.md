<p align="center">
  <img src="./assets/icon.ico" width="128" />
</p>

<p align="center">
  <img src="screenshot.png" width="420" />
</p>

# 🚀 Portr

**Portr**, Windows işletim sistemi üzerinde yerel geliştirme (local development) süreçlerini yönetmeyi kolaylaştıran, sistem tepsisinde (system tray) çalışan modern bir port ve süreç yönetim aracıdır.

Özellikle Next.js, Docker veya Node.js servisleri ile çalışan geliştiricilerin sıkça karşılaştığı "Port already in use" (Port zaten kullanımda) hatasını terminal karmaşasına girmeden çözmek için tasarlanmıştır.

---

## 🛠 Öne Çıkan Özellikler

* **⚡ Hızlı Port Analizi:** Aktif kullanılan tüm portları ve bu portları kullanan servisleri anlık olarak listeler.
* **📂 Dizin Bilgisi:** Sadece süreç (PID) bilgisini değil, çalışan uygulamanın hangi dosya dizininde olduğunu gösterir.
* **🎯 Tek Tıkla Kill:** Çakışan veya açık kalan portları `taskkill` komutlarıyla uğraşmadan anında sonlandırır.
* **📥 Minimalist Tasarım:** Sistem tepsisinde (System Tray) konumlanarak ekran kalabalığını önler ve hızlı erişim sağlar.
* **🎨 Modern Stack:** Electron, Vite, React ve Material Ui ile geliştirilmiş performanslı arayüz.

## 🚀 Kurulum

### Geliştirici Modu
Projeyi yerelinizde çalıştırmak için aşağıdaki adımları izleyin:

```bash
git clone https://github.com/MetaMsa/Portr.git

cd Portr

npm install

npm start
```

### Derleme (Build)

```bash
npm run make
```

## 💻 Teknoloji Yığını

Electron ⚛️ + Vite ⚡ + React ⚛️ + Material Ui

## 🤝 Katkıda Bulunma

Her türlü katkıya açığız. Hataları bildirmek veya yeni özellik önerileri için pull request gönderebilirsiniz.

## 📜 Lisans

Bu proje MIT lisansı ile lisanslanmıştır.