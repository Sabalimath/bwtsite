import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { ArticleForm } from "@/components/admin/ArticleForm";
import { updateArticle } from "@/lib/actions/admin";
import type { Database } from "@/types/database";
import type { ActionResult } from "@/lib/actions/auth";

type Params = Promise<{ id: string }>;
type ArticleRow = Database["public"]["Tables"]["articles"]["Row"];

export const metadata: Metadata = {
  title: "Modifier un article — Admin",
  robots: { index: false },
};

export default async function ModifierArticlePage({ params }: { params: Params }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: article } = await supabase
    .from("articles")
    .select("*")
    .eq("id", id)
    .single() as { data: ArticleRow | null; error: unknown };

  if (!article) notFound();

  const boundAction = async (prev: ActionResult | null, formData: FormData): Promise<ActionResult> => {
    "use server";
    return updateArticle(id, prev, formData);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/admin/actualites" className="text-sm font-medium text-charcoal-400 hover:text-rose-600 transition-colors">← Actualités</Link>
        <span className="text-charcoal-200" aria-hidden="true">/</span>
        <h1 className="font-display text-xl font-bold text-charcoal-900 truncate max-w-md">{article.title}</h1>
      </div>
      <div className="bg-white border border-neutral-200 rounded-2xl p-6 sm:p-8">
        <ArticleForm article={article} action={boundAction} />
      </div>
    </div>
  );
}
