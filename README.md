# API Destinasi

Project ini merupakan REST API dan GraphQL API untuk mengelola data destinasi dan region.

## 1. Persiapan

Pastikan Node.js sudah terpasang. Buka terminal pada folder project, kemudian jalankan:

```bash
npm install graphql
```

Jika project sudah memiliki `package.json` dan dependency `graphql`, langkah instalasi tersebut tidak perlu diulang.

## 2. Struktur file

```text
project/
├── server.js
├── README.md
└── data/
    ├── destinations.json
    ├── regions.json
    ├── api-keys.json
    └── users.json
```

Keterangan:
- `server.js`: kode utama server, router, REST API, autentikasi, dan GraphQL.
- `data/destinations.json`: menyimpan data destinasi.
- `data/regions.json`: menyimpan data wilayah/region.
- `data/api-keys.json`: daftar API Key untuk mengakses API.
- `data/users.json`: data pengguna untuk proses login.

File JSON di dalam folder `data` harus tersedia dan menggunakan format JSON yang valid.

## 3. Menjalankan server

Jalankan perintah berikut dari folder project:

```bash
node server.js
```

Server berjalan pada:

```text
http://localhost:3000
```

Setiap request API perlu menyertakan header `x-api-key` yang terdaftar di `data/api-keys.json`. Endpoint yang memerlukan autentikasi juga membutuhkan token pada header `Authorization: Bearer <token>`.

## 4. Versi API yang tersedia

### URI versioning

Versi dapat ditentukan melalui alamat URL:

- `GET /v1/destinations`
- `GET /v1/destinations/1`
- `GET /v2/destinations`
- `GET /v2/destinations/1`
- `GET /v2/regions`
- `GET /v2/regions/1`

Versi v1 menggunakan representasi region berupa nama, sedangkan v2 menggunakan struktur data destinasi yang menyertakan `regionId`.

### Header versioning

Versi juga dapat ditentukan melalui header `x-api-version` tanpa awalan versi pada URL. Contoh:

```http
GET /destinations/1
x-api-version: 1
x-api-key: API_KEY_ANDA
```

atau:

```http
GET /destinations/1
x-api-version: 2
x-api-key: API_KEY_ANDA
```

Nilai header yang diterima hanya `1` atau `2`. Jika awalan versi URL tidak digunakan dan header `x-api-version` tidak dikirim, server mengembalikan status `400` dengan petunjuk cara menentukan versi.

Alamat `/v1/...` dan `/v2/...` tetap dapat digunakan seperti sebelumnya.

## 5. Filter regionId pada v2

Endpoint `GET /v2/destinations` mendukung query parameter `regionId`:

```text
GET /v2/destinations?regionId=3
```

Request tersebut hanya mengembalikan destinasi dengan `regionId` bernilai `3`. Jika parameter `regionId` tidak disertakan, seluruh destinasi tetap dikembalikan. Fitur ini merupakan tambahan pada v2 dan tidak mengubah perilaku v1.

## 6. GraphQL

GraphQL tersedia melalui endpoint:

```text
POST /graphql
```

Contoh query untuk mengambil informasi cuaca region:

```graphql
{
  region(id: "1") {
    name
    weather {
      temperature
      windSpeed
      windSpeedKmh
      humidity
      time
    }
  }
}
```

Field `windSpeedKmh` merupakan field baru yang menyediakan nilai kecepatan angin yang sama dengan `windSpeed`. Field `windSpeed` ditandai `@deprecated` dengan keterangan agar pengguna beralih ke `windSpeedKmh`. Field lama tetap dapat digunakan agar query sebelumnya tidak langsung rusak.

## 7. Tanggal berakhirnya v1

Versi API v1 dijadwalkan berakhir pada **30 Juni 2027 pukul 00.00 UTC**. Respons dari endpoint v1 menyertakan header `Sunset` sebagai pemberitahuan tanggal penghentian versi tersebut. Pengguna disarankan beralih ke v2 sebelum tanggal tersebut.
