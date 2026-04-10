# 📊 Sistem Monitoring Perangkat (Pub/Sub berbasis WebSockets)

Proyek ini adalah simulasi **Sistem Monitoring Perangkat (Device Monitoring)** waktu-nyata (*real-time*) yang mengimplementasikan arsitektur **Publish-Subscribe (Pub/Sub)**. Dibangun menggunakan **Node.js** sebagai *Message Broker* dan antarmuka web murni (HTML/JS) sebagai Klien (*Publisher* & *Subscriber*).

## ✨ Fitur Utama

* **1. Komunikasi Real-Time:** Menggunakan protokol WebSockets (`ws`) untuk pengiriman data tanpa *delay* dan tanpa *polling*.
* **2. Arsitektur Pub/Sub Terdekopling:** *Publisher* (Sensor) dan *Subscriber* (Dashboard Admin) tidak saling terhubung langsung, melainkan dikelola secara terpusat oleh *Message Broker*.
* **3. Routing Berbasis Topik:** Pesan dikirimkan secara spesifik berdasarkan topik metrik (`Suhu`, `CPU`, `RAM`).
* **4. Simulasi Otomatis:** Dilengkapi dengan generator data acak untuk mensimulasikan sensor perangkat IoT/Server yang terus memancarkan metrik.
* **5. Dashboard Interaktif:** Klien dapat secara dinamis berlangganan (*subscribe*) atau berhenti berlangganan (*unsubscribe*) dari metrik tertentu kapan saja.

## 🛠️ Prasyarat (Prerequisites)

Sebelum menjalankan proyek ini, pastikan Anda telah menginstal:
* [Node.js](https://nodejs.org/) (Versi 12.x atau lebih baru)
* Web Browser modern (Chrome, Firefox, Edge, Safari)

## 🚀 Cara Instalasi & Menjalankan

Ikuti langkah-langkah berikut untuk menjalankan simulasi di komputer lokal Anda:

### 1. Persiapan Server Broker
1. Buka Terminal atau Command Prompt.
2. Arahkan ke direktori proyek ini.
3. Inisialisasi proyek dan instal *library* WebSocket (`ws`):
```javascript
   bash
   npm init -y
   npm install ws
```
### 2. Menjalankan Message Broker
Jalankan server Node.js yang bertindak sebagai Message Broker:

Ordered lists are numbered automatically:
```javascript
  node server.js
```
Jika berhasil, terminal akan menampilkan pesan: 🚀 Broker Monitoring berjalan di ws://localhost:8080

### 3. Menjalankan Message Broker
1. Buka file index.html menggunakan web browser pilihan Anda.
2. Anda dapat membuka file ini di beberapa tab atau jendela (window) sekaligus untuk melihat bagaimana data disinkronkan ke banyak klien (fan-out).
3. Klik tombol Mulai Sensor pada panel kiri untuk memancarkan data.
4. Centang kotak metrik (Suhu, CPU, RAM) pada panel kanan untuk mulai menerima data secara real-time.

