# Frontend Technical Test

## Overview

Selamat datang pada Frontend Technical Test.

Tujuan dari test ini adalah untuk mengevaluasi kemampuan Anda dalam membangun aplikasi dengan memperhatikan:

* React Fundamentals
* Component Design
* Code Structure
* API Integration
* Error Handling
* Unit Testing
* Clean Code

---

# "THE APP"

+ Use Node 20.20.* ++
+ Run the npm i and wait until the process finish.
+ Didalam aplikasi tersebut sudah terinstall beberapa depedencies, antara lain:
  + Ant design
  + Tailwind
  + React redux
  + Zod
  + React hook form
  + Jest

---

# Rules

* Gunakan **React + TypeScript**
* UI Library bebas (Ant Design, Material UI, Tailwind, dll.)
* State management bebas (jika diperlukan)
* Anda diperbolehkan menggunakan library pendukung sesuai kebutuhan.
* Fokus pada kualitas kode daripada banyaknya fitur.
* Buatlah Branch dari main dengan peserta kalian masing-masing.

---

# API

Gunakan endpoint berikut:

```
https://dummyjson.com/users
```

---

# Requirements

## 1. Employee List

Tampilkan daftar employee.

Minimal informasi yang ditampilkan:

* Avatar
* Full Name
* Email
* Company

---

## 2. Search Employee

Tambahkan fitur pencarian berdasarkan nama.

### Requirement

* Search by name
* Debounce minimal **500ms**

---

## 3. Loading State

Saat data sedang diambil dari API:

* Jangan menampilkan halaman kosong.
* Tampilkan loading indicator atau skeleton.

---

## 4. Error State

Apabila request gagal:

Tampilkan halaman atau komponen error.

Contoh:

```
Failed to fetch employee.

[ Retry ]
```

Tombol Retry harus melakukan request ulang.

---

## 5. Employee Detail

Ketika user memilih salah satu employee,

Tampilkan detail menggunakan:

* Routing to the new page , Modal
  atau dengan
* Drawer

Minimal informasi:

* Photo
* Full Name
* Email
* Phone Number
* Address
* Company

---

## 6. Project Structure

Pisahkan kode ke dalam folder yang sesuai.

**Catatan**

Business logic tidak boleh seluruhnya berada di `App.tsx`.

API call sebaiknya dipisahkan ke dalam folder yang berbeda.

---

## 7. Unit Testing

Tambahkan minimal **2 Unit Test**.

Minimal lakukan testing terhadap:

> Tidak diwajibkan mencapai coverage tertentu. Fokus pada kualitas test dan pemahaman dasar testing.

---

# Bonus (Opsional)

Jika masih memiliki waktu, tambahkan fitur yang membantu seperti:

* Sorting (A-Z / Z-A)
* Action Plan pada table,(Update, Delete - dengan hanya memanfaatkan state management)

---

# Technical Notes

Boleh menggunakan:

* React Router
* Axios / Fetch API
* Redux Toolkit
* React Hook Form
* Zod
* Ant Design
* Material UI
* Tailwind CSS

---

# What We Assess

## React Fundamentals

* Functional Component
* Hooks
* State Management
* Rendering

---

## Component Design

Apakah component dipisahkan dengan baik.

---

## TypeScript

* Gunakan typing yang jelas

---

## Code Structure

* Folder rapi
* Reusable Component
* Separation of Concerns

---

## API Integration

* Service dipisahkan
* Error Handling
* Loading Handling

---

## Unit Testing

Kami ingin melihat bahwa Anda memahami dasar-dasar testing pada React Component.

Kami tidak mengharapkan test yang kompleks, namun test yang memiliki tujuan yang jelas.

---

# Submission

Silakan MR/PR ke repository GitHub yang tersedia.
Dengan informasi yang deskriptif dan menjelaskan apa yang sedang di ajukan.

---

# Notes

Kami lebih menghargai:

* Kode yang bersih
* Struktur project yang baik
* Penamaan yang konsisten
* Pemisahan business logic dan UI
* Kemampuan menjelaskan keputusan teknis

dibandingkan jumlah fitur yang berhasil diselesaikan.
