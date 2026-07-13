# Lion Parcel CRM — Interactive Mockup

Flat-FE **demo mockup** untuk Lion Parcel CRM (MileApp Web Custom Module).
Tujuannya menunjukkan **tampilan & alur** ke stakeholder — **tanpa backend**, semua
data dummy di memori.

## Stack & Standar

- **Vite + React + TypeScript**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **shadcn/ui** (style `new-york`) — komponen di-vendor di `src/components/ui`
- **Tema: light**, token dari **MileApp Design System**
  (Primary Azure-500 `#02A8F3`, radius 6px, grid spacing 8px, Neutral scale).
  Token dipetakan di `src/index.css` (`:root` → `@theme inline`).

## Menjalankan

```bash
cd ext-service/lion-parcel
npm install
npm run dev      # http://localhost:5178
```

Build produksi: `npm run build` → `dist/`.

## Yang bisa didemokan (interaktif)

- **Navigasi antar-module** lewat sidebar (state-based, tanpa reload).
- **Add new record** → tombol "Buat {Entity}" membuka **form dialog**; submit
  akan menambah baris baru ke list/kanban secara langsung.
- **Kanban ↔ List** (tab) untuk Leads & Opportunities.
- **Detail view** → klik card/baris **Lead** atau **Opportunity** membuka halaman detail:
  header + **pipeline stepper** (tahap saat ini di-highlight) + panel kiri
  (Details / Activity / Feed-Chatter / History) yang **mengganti isi panel tengah**
  saat diklik. Feed punya composer interaktif. Komponen: `components/record-detail.tsx`.
- **Approvals** read-only (persetujuan diproses di Salesforce) — aksi "Lihat Detail"
  menampilkan dialog perubahan pipeline (from → to) + kolom Source (Lead/Opportunity).
- **Gamification** di Dashboard (poin, leaderboard, badge, aktivitas berpoin).
- **Settings** (tab horizontal, extensible) → tab **Gamification Point** untuk edit
  poin per aktivitas & target bulanan; perubahannya **langsung tersinkron ke Dashboard**
  via context store (`src/store/gamification.tsx`).
- **Hapus baris** via menu aksi (⋯) di tabel.

## Module

| Menu | Isi | Interaksi |
|------|-----|-----------|
| Dashboard | Stat cards, pipeline by stage, aktivitas terbaru | — |
| Leads | Pipeline (Kanban) + List | Buat Lead, hapus |
| Accounts | List | Buat Account, hapus |
| Contacts | List (avatar) | Buat Contact, hapus |
| Opportunities | Pipeline (Kanban) + List | Buat Opportunity, hapus |
| Activities | List (Visit/Call/Meeting/Email/WhatsApp) | Buat Activity, hapus |
| Approvals | List pengajuan | Approve / Reject |

## Struktur

```
src/
  components/ui/     shadcn primitives (button, card, dialog, table, select, tabs, ...)
  components/        sidebar, topbar, kanban, form-dialog, status-badge, ...
  data/              types.ts (Salesforce-compatible shapes) + mock.ts
  pages/             satu file per module
  index.css          MileApp design tokens (light)
  App.tsx            layout + navigasi state-based
```

> Catatan: nama field data model mengikuti konvensi **Salesforce-compatible**
> (Lead/Account/Contact/Opportunity), sesuai keputusan desain M1. Ini mockup —
> belum tersambung API/DB.
