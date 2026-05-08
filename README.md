# OpenJob RESTful API - Versi 1

RESTful API untuk platform rekrutmen kerja internal perusahaan, dibangun dengan Node.js, Express.js, dan PostgreSQL.

## Cara Menjalankan

### 1. Prasyarat
- Node.js v22 (LTS)
- PostgreSQL
- npm

### 2. Install Dependencies
```bash
npm install
```

### 3. Konfigurasi Environment
Buat file `.env` di root proyek (contoh ada di `.env.example`):

HOST=localhost
PORT=5000

PGUSER=postgres
PGPASSWORD=yourpassword
PGDATABASE=openjob
PGHOST=localhost
PGPORT=5432

ACCESS_TOKEN_KEY=your_long_access_token_secret
REFRESH_TOKEN_KEY=your_long_refresh_token_secret
```

### 4. Buat Database
```sql
CREATE DATABASE openjob;
```

### 5. Jalankan Migrasi
```bash
npm run migrate
```

### 6. Jalankan Server
```bash
npm run start:dev
```

Server berjalan di `http://localhost:5000`

## Endpoint

### Public (tanpa autentikasi)
| Method | Endpoint | Keterangan |
|--------|----------|------------|
| POST | /users | Register user baru |
| GET | /users/:id | Get profil user |
| GET | /companies | List semua perusahaan |
| GET | /companies/:id | Detail perusahaan |
| GET | /categories | List semua kategori |
| GET | /categories/:id | Detail kategori |
| GET | /jobs | List semua job (support ?title & ?company-name) |
| GET | /jobs/:id | Detail job |
| GET | /jobs/company/:companyId | Job per perusahaan |
| GET | /jobs/category/:categoryId | Job per kategori |
| POST | /authentications | Login |
| PUT | /authentications | Refresh token |
| GET | /documents | List dokumen |
| GET | /documents/:id | Detail dokumen |

### Protected (perlu `Authorization: Bearer <token>`)
| Method | Endpoint | Keterangan |
|--------|----------|------------|
| GET | /profile | Profil user aktif |
| GET | /profile/applications | Lamaran saya |
| GET | /profile/bookmarks | Bookmark saya |
| DELETE | /authentications | Logout |
| POST | /companies | Buat perusahaan |
| PUT | /companies/:id | Update perusahaan |
| DELETE | /companies/:id | Hapus perusahaan |
| POST | /categories | Buat kategori |
| PUT | /categories/:id | Update kategori |
| DELETE | /categories/:id | Hapus kategori |
| POST | /jobs | Buat job |
| PUT | /jobs/:id | Update job |
| DELETE | /jobs/:id | Hapus job |
| POST | /applications | Lamar job |
| GET | /applications | List semua lamaran |
| GET | /applications/:id | Detail lamaran |
| PUT | /applications/:id | Update status lamaran |
| DELETE | /applications/:id | Hapus lamaran |
| POST | /jobs/:jobId/bookmark | Bookmark job |
| GET | /jobs/:jobId/bookmark/:id | Detail bookmark |
| DELETE | /jobs/:jobId/bookmark | Hapus bookmark |
| GET | /bookmarks | Semua bookmark user aktif |
| POST | /documents | Upload dokumen (multipart/form-data, field: document) |
| DELETE | /documents/:id | Hapus dokumen |


## Teknologi
- **Runtime**: Node.js v22
- **Framework**: Express.js v5
- **Database**: PostgreSQL
- **ORM/Migration**: node-pg-migrate
- **Validasi**: joi
- **Auth**: JWT (jsonwebtoken), bcrypt
- **File Upload**: multer
