-- Migration: Add user moderation & suspension columns to public.users
-- Run this in Supabase SQL Editor (Dashboard -> SQL Editor -> New Query)

ALTER TABLE public.users
  ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'active',
  ADD COLUMN IF NOT EXISTS suspended_until TIMESTAMPTZ NULL,
  ADD COLUMN IF NOT EXISTS suspended_reason TEXT NULL,
  ADD COLUMN IF NOT EXISTS suspended_at TIMESTAMPTZ NULL,
  ADD COLUMN IF NOT EXISTS suspended_by TEXT NULL;

CREATE INDEX IF NOT EXISTS idx_users_status ON public.users (status);
CREATE INDEX IF NOT EXISTS idx_users_suspended_until ON public.users (suspended_until)
  WHERE status = 'suspended';
