-- 새 학습용 Supabase 프로젝트 SQL Editor에서 실행. 기존 테이블은 변경/삭제하지 않는다.
CREATE TABLE public.work_items (
 id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 owner_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
 title TEXT NOT NULL CHECK (length(trim(title)) BETWEEN 1 AND 100),
 content TEXT NOT NULL CHECK (length(trim(content)) BETWEEN 1 AND 3000),
 status TEXT NOT NULL DEFAULT 'idea' CHECK(status IN ('idea','doing','done')),
 created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.work_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY own_read ON public.work_items FOR SELECT TO authenticated USING ((SELECT auth.uid())=owner_id);
CREATE POLICY own_insert ON public.work_items FOR INSERT TO authenticated WITH CHECK ((SELECT auth.uid())=owner_id);
CREATE POLICY own_update ON public.work_items FOR UPDATE TO authenticated USING ((SELECT auth.uid())=owner_id) WITH CHECK ((SELECT auth.uid())=owner_id);
CREATE POLICY own_delete ON public.work_items FOR DELETE TO authenticated USING ((SELECT auth.uid())=owner_id);
GRANT SELECT,INSERT,UPDATE,DELETE ON public.work_items TO authenticated;
