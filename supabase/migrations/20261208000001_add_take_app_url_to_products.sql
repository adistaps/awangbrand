-- Tambah kolom take_app_url pada tabel products untuk integrasi link Take.app
ALTER TABLE public.products
ADD COLUMN IF NOT EXISTS take_app_url TEXT;
