-- Add thumbnail_path column to resources for fast 480x270 WebP document thumbnails
ALTER TABLE public.resources
ADD COLUMN IF NOT EXISTS thumbnail_path TEXT;
