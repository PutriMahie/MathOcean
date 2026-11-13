# API prototipe
- `GET /health` — pemeriksaan server.
- `POST /api/student/verify` — menerima `{ "code": "..." }`.
- `POST /api/results` — menerima kode siswa, skor, dan total.
- `POST /api/cognitive-load` — menerima kode siswa dan array rating 1–5.
- `POST /api/tutor` — menerima pertanyaan dan mengembalikan respons tutor fallback.

Backend contoh belum terhubung ke Supabase atau penyedia AI. Integrasi harus ditambahkan dan diuji.
