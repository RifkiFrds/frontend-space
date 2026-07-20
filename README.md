# Frontend Technical Test

## Prerequisites

Pastikan environment yang digunakan memenuhi requirement berikut:

- Node.js **v20.20.2**
- npm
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

Jika Anda menggunakan Windows dan mengalami kendala saat proses instalasi dependency, lakukan langkah berikut:

1. Hapus file `package-lock.json`
2. Buka file `package.json`
3. Hapus dependency berikut apabila ada:

```json
"@rolldown/binding-darwin-x64"
```

4. Jalankan kembali:

```bash
npm install
```

---

## Run Project

```bash
npm run dev
```

---

## Overview

Pada sesi technical test hari ini, Anda diminta untuk membangun sebuah aplikasi **Todo List** menggunakan **React** dan **TypeScript**.

Fokus utama dari soal ini bukan hanya menyelesaikan fitur CRUD, tetapi juga bagaimana Anda mendesain state, mengelola perubahan data, serta menghasilkan kode yang bersih, mudah dipelihara, dan scalable.

Silakan jelaskan proses berpikir dan keputusan teknis Anda selama mengerjakan.

---

# Objective

Bangun aplikasi Todo List yang mendukung operasi dasar CRUD serta fitur **Undo** dan **Redo**.

---

# Requirements

## Functional Requirements

## 1. Display Todo List

Tampilkan daftar Todo.

Setiap Todo minimal memiliki:

- Title
- Status (Completed / Incomplete)

Contoh:

```
☐ Learn React
☑ Learn TypeScript
☐ Build Todo App
```

---

## 2. Add Todo

User dapat menambahkan Todo baru.

- Todo tidak boleh kosong.
- Setelah berhasil ditambahkan, input dapat dikosongkan kembali.

---

## 3. Edit Todo

User dapat mengubah isi Todo yang sudah ada.

---

## 4. Delete Todo

User dapat menghapus Todo.

---

## 5. Toggle Complete

User dapat mengubah status Todo menjadi:

- Completed
- Incomplete

---

## 6. Undo

Sediakan tombol **Undo**.

Undo harus mengembalikan aplikasi ke **state sebelumnya**, termasuk:

- Add Todo
- Edit Todo
- Delete Todo
- Toggle Complete

Jika tidak ada history sebelumnya, tombol Undo dapat dinonaktifkan.

---

## 7. Redo

Sediakan tombol **Redo**.

Redo mengembalikan state yang sebelumnya telah di-Undo.

Jika tidak ada history selanjutnya, tombol Redo dapat dinonaktifkan.

---

## 8. State Consistency

Undo dan Redo harus selalu menghasilkan state yang konsisten.

Contoh:

```
Initial

↓

Add A

↓

Add B

↓

Delete A

↓

Undo

↓

Undo

↓

Redo
```

State akhir harus sesuai dengan urutan perubahan yang dilakukan.

---

## Technical Requirements

### Wajib menggunakan:

- React
- TypeScript
- Functional Components
- React Hooks

---

### Tidak diperbolehkan menggunakan library tambahan untuk implementasi Undo/Redo.

Implementasikan seluruh logic menggunakan React dan TypeScript.

## Code Quality

Perhatikan hal-hal berikut:

- Readability
- Maintainability
- Reusable Component
- Separation of Concerns
- Type Safety
- Immutability

---

## Bonus (Optional)

Jika waktu masih tersedia, Anda dapat menambahkan salah satu atau beberapa fitur berikut.

## 1. Custom Hook

Pisahkan logic Undo/Redo menjadi custom hook.

Contoh:

```ts
const { state, undo, redo, canUndo, canRedo, commit } = useUndo();
```

---

## 2. Local Storage

Persist Todo sehingga tetap tersedia setelah browser di-refresh.

---

## 3. Search Todo

Tambahkan fitur pencarian Todo.

---

## 4. Filter

Tambahkan filter:

- All
- Active
- Completed

---

## 5. Clear Completed

Tambahkan tombol untuk menghapus seluruh Todo yang telah selesai.

---

## 6. Keyboard Shortcut

Contoh:

```
Ctrl + Z
```

Undo

```
Ctrl + Y
```

Redo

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
- Type Safety

---

## State Management

- Update State
- Immutable Update
- State Consistency

---

### Problem Solving

- Implementasi Undo/Redo
- Penanganan edge case
- Struktur solusi

---

### Code Quality

- Naming
- Folder Structure
- Reusability
- Maintainability
- Separation of Concerns

---

## Yang Tidak Dinilai

- Desain UI yang kompleks
- Animasi
- Styling yang mewah

---

## Waktu Pengerjaan

**45 menit**

---

### Catatan

- Fokus utama adalah kualitas implementasi, bukan tampilan UI.
- Anda bebas menentukan struktur project dan pendekatan implementasi.
- Jika terdapat asumsi tertentu dalam solusi Anda, silakan jelaskan kepada interviewer.
- Selama sesi live coding, interviewer dapat mengajukan pertanyaan lanjutan mengenai keputusan desain dan implementasi yang dipilih.

---

Selamat mengerjakan!
