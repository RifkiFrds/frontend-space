# Frontend Technical Test

## Prerequisites

Pastikan environment yang digunakan memenuhi requirement berikut:

- **Node.js v20.20.2**
- **npm** (mengikuti versi bawaan Node.js)

> Disarankan menggunakan Node Version Manager (nvm) agar mudah berpindah versi Node.js.

---

## Installation

Clone repository terlebih dahulu, kemudian jalankan:

```bash
npm install
```

atau

```bash
npm i
```

---

## Windows Users

Project ini dibuat menggunakan **Rolldown**. Jika Anda menggunakan Windows dan mengalami error saat proses instalasi dependency, lakukan langkah berikut:

1. Hapus file `package-lock.json`

2. Buka file `package.json`

3. Hapus dependency berikut:

```json
"@rolldown/binding-darwin-x64"
```

4. Jalankan kembali instalasi dependency:

```bash
npm install
```

atau

```bash
npm i
```

---

## 📋 Overview

Pada sesi technical test hari ini, Anda diminta untuk membangun sebuah halaman galeri gambar yang menerapkan **Infinite Scroll** tanpa menggunakan library pihak ketiga.

Fokus utama dari soal ini adalah bagaimana Anda mendesain solusi yang bersih, reusable, dan mudah dipelihara.

---

# Objective

Buat sebuah halaman yang menampilkan daftar gambar menggunakan mekanisme **Infinite Scroll**.

Saat pengguna melakukan scroll hingga mendekati bagian bawah halaman, aplikasi harus secara otomatis mengambil data berikutnya dan menambahkan hasilnya ke daftar yang sudah ada.

---

# Requirements

## Functional Requirements

### 1. Gallery Page

- Buat satu halaman yang menampilkan daftar gambar.
- Setiap item minimal menampilkan:
  - Image
  - Title
- Layout bebas (Grid/List).

---

### 2. Fetch Images

Gunakan API berikut:

```
https://picsum.photos/v2/list?page=<page>&limit=<limit>
```

Contoh:

```
https://picsum.photos/v2/list?page=1&limit=10
```

Aturan:

- Maksimal mengambil **10–20 data** setiap request.
- Tidak boleh mengambil seluruh data sekaligus.
- Data berikutnya hanya diambil ketika diperlukan.

---

### 3. Infinite Scroll

Halaman **tidak memiliki pagination**.

Ketika user melakukan scroll hingga mendekati bagian bawah halaman:

- otomatis melakukan fetch data berikutnya
- data baru ditambahkan ke list lama
- posisi scroll tidak boleh kembali ke atas

Contoh flow:

```
Load Page
      │
      ▼
Fetch Page 1
      │
      ▼
Render 10 Images
      │
      ▼
User Scroll
      │
      ▼
Reach Bottom
      │
      ▼
Fetch Page 2
      │
      ▼
Append Images
      │
      ▼
User Scroll Again
      │
      ▼
Fetch Page 3
```

---

### 4. Custom Hook

Seluruh logic infinite scroll harus dipisahkan dengan Tampilan UI ke dalam **Custom Hook**.

Hook diharapkan menangani:

- current page
- loading state
- error state
- trigger fetch berikutnya
- append data
- hasMore (jika diperlukan)

---

### 5. Loading State

Saat proses fetch berlangsung:

- tampilkan loading indicator
- hindari multiple request yang tidak diperlukan

---

### 6. Error Handling

Jika request gagal:

- tampilkan informasi error
- aplikasi tidak crash

---

## Technical Requirements

### Wajib menggunakan

- React
- TypeScript
- Functional Component
- React Hooks

---

### Tidak diperbolehkan menggunakan library Infinite Scroll

Contoh yang **tidak boleh digunakan**:

- react-infinite-scroll-component
- react-window
- react-virtualized
- react-virtuoso

Implementasi infinite scroll harus dibuat sendiri.

---

## Code Quality

Perhatikan hal-hal berikut:

- Separation of Concerns
- Reusable Code
- Readability
- Maintainability
- Type Safety
- Clean Component Structure

---

## Bonus (Optional)

Jika waktu masih tersedia, Anda dapat menambahkan salah satu atau beberapa fitur berikut.

### Loading Skeleton

Menampilkan skeleton saat data sedang dimuat.

---

### Image Lazy Loading

Optimasi loading gambar.

---

### Retry Button

Ketika request gagal.

---

### Debounce / Throttle

Mengurangi trigger fetch yang berlebihan saat scroll.

---

### Intersection Observer

Bisa menggunakan Intersection Observer jika memahami, untuk sebagai pengganti event `scroll`.
Jika tidak bisa, teman-teman bisa gunakan event scroll atau cara yang dirasa bisa teman-teman pakai.

---

### Responsive Layout

Layout tetap nyaman digunakan pada desktop maupun mobile.

---

## Hal yang Akan Dinilai

### React

- Pemahaman React Hooks
- State Management
- Component Design

---

### TypeScript

- Typing
- Interface
- Generic (jika diperlukan)

---

### Async Programming

- Fetch API
- Promise Handling
- Error Handling

---

### Infinite Scroll Implementation

- Tidak terjadi duplicate request
- Tidak fetch berkali-kali saat loading
- Data tetap ter-append
- Scroll tetap smooth

---

### Custom Hook Design

- Reusable
- Mudah dipahami
- Tidak mencampur UI dengan business logic

---

### Code Quality

- Struktur folder
- Naming
- Clean Code
- Best Practice

---

## Yang Tidak Dinilai

- Desain UI yang kompleks
- Animasi
- Styling yang mewah

Fokus utama adalah implementasi React, TypeScript, dan kemampuan problem solving.

---

## Waktu Pengerjaan

**60 menit**

---

Selamat mengerjakan!
