# 🗺️ Travel App Navigation — Expo & React Navigation

Aplikasi mobile sederhana berbasis **React Native** dan **Expo** yang mendemonstrasikan implementasi sistem navigasi modern menggunakan gabungan **Bottom Tab Navigation** (navigasi menu bawah) dan **Stack Navigation** (navigasi tumpukan halaman linier).

Aplikasi ini sangat cocok digunakan sebagai *boilerplate* (templat dasar) awal bagi mahasiswa Sistem Informasi atau pengembang yang ingin memahami alur perpindahan antar halaman (*screen lifecycle*) serta pengiriman parameter data (*state passing*) di React Native.

---

## 🚀 Fitur Utama

*   **Nested Navigation:** Menggabungkan Stack Navigator di dalam Tab Navigator untuk alur *User Experience (UX)* yang mulus.
*   **State & Data Passing:** Mengirimkan objek data destinasi secara dinamis dari halaman daftar (`HomeScreen`) ke halaman detail (`DetailScreen`).
*   **Custom Global Header Style:** Desain *header* seragam dengan aksen hijau toska (`#00b894`) khas aplikasi travel modern.
*   **Dynamic Vector Icons:** Ikon tab bawah otomatis berubah mengikuti status keaktifan halaman menggunakan `@expo/vector-icons (Ionicons)`.
*   **Conditional Rendering:** Halaman favorit akan mendeteksi isi data secara otomatis untuk menampilkan pesan *"No favorites yet"* jika data kosong.

---

## 🛠️ Tech Stack yang Digunakan

| Komponen / Library | Fungsi |
| :--- | :--- |
| **Expo / React Native** | Core framework pengembangan aplikasi mobile multiplatform. |
| **@react-navigation/native** | Core state provider untuk manajemen rute navigasi global. |
| **@react-navigation/native-stack** | Manajemen navigasi linier (Push, Pop, Go Back). |
| **@react-navigation/bottom-tabs** | Manajemen menu navigasi utama di bagian bawah layar. |
| **@expo/vector-icons** | Penyedia ikon visual gratis siap pakai (Ionicons pack). |

---

## 📁 Struktur Komponen Kode

Aplikasi ini dibagi menjadi beberapa fungsi komponen mandiri dengan tugas spesifik:

1.  **`App()`** -> *Root component* pembungkus `NavigationContainer` global.
2.  **`TabNavigator()`** -> Mengatur navigasi utama bawah: **HomeTab**, **SearchTab**, dan **FavoritesTab**.
3.  **`HomeStackNavigator()`** -> Stack khusus untuk alur menu Home agar `HomeScreen` dan `DetailScreen` bisa bertumpuk dan memiliki tombol *Back* otomatis.
4.  **`HomeScreen`** -> Menampilkan daftar destinasi populer (`Bali`, `Jakarta`, `Yogyakarta`) menggunakan interaksi `TouchableOpacity`.
5.  **`DetailScreen`** -> Menangkap data rute (`route.params`) dan menampilkan detail spesifik lokasi yang diklik.
6.  **`SearchScreen`** -> Menyediakan kolom input pencarian berbasis state *Controlled Input*.
7.  **`FavoritesScreen`** -> Tempat penampungan daftar lokasi yang disukai oleh pengguna.

---

## 💻 Cara Menjalankan Proyek

Pastikan kamu sudah menginstal Node.js di komputermu, kemudian ikuti langkah berikut:

### 1. Clone Repositori & Masuk ke Folder Proyek
```bash
git clone <url-repository-kamu>
cd <nama-folder-proyek>
