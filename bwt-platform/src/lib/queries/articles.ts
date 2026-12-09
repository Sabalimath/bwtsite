import { createClient } from "@/lib/supabase/server";
import type { Article, ArticleCard } from "@/types/models";
import type { Database, ArticleType } from "@/types/database";

type ArticleRow = Database["public"]["Tables"]["articles"]["Row"];
type ProfileRow = Database["public"]["Tables"]["profiles"]["Row"];

/** Liste des articles publiés */
export async function getArticles(options: {
  type?: ArticleType;
  search?: string;
  page?: number;
  limit?: number;
} = {}): Promise<{ articles: ArticleCard[]; total: number }> {
  const supabase = await createClient();
  const { type, search, page = 1, limit = 12 } = options;
  const offset = (page - 1) * limit;

  let query = supabase
    .from("articles")
    .select(
      "id, slug, title, type, cover_url, excerpt, tags, published_at, author_id",
      { count: "exact" },
    )
    .eq("status", "published")
    .order("published_at", { ascending: false })
    .range(offset, offset + limit - 1);

  if (type) query = query.eq("type", type);
  if (search) query = query.ilike("title", `%${search}%`);

  const { data, count, error } = await query as {
    data: (Partial<ArticleRow> & { author_id: string | null })[] | null;
    count: number | null;
    error: unknown;
  };

  if (error || !data) return { articles: [], total: 0 };

  // Récupérer les auteurs
  const authorIds = [...new Set(data.map((a) => a.author_id).filter(Boolean))] as string[];
  let authorsMap: Record<string, Pick<ProfileRow, "first_name" | "last_name">> = {};

  if (authorIds.length > 0) {
    const { data: authors } = await supabase
      .from("profiles")
      .select("id, first_name, last_name")
      .in("id", authorIds) as {
        data: (Pick<ProfileRow, "id" | "first_name" | "last_name">)[] | null;
        error: unknown;
      };

    if (authors) {
      authorsMap = Object.fromEntries(
        authors.map((a) => [a.id, { first_name: a.first_name, last_name: a.last_name }]),
      );
    }
  }

  const articles: ArticleCard[] = data.map((a) => ({
    id:           a.id ?? "",
    slug:         a.slug ?? "",
    title:        a.title ?? "",
    type:         (a.type ?? "actualite") as ArticleType,
    cover_url:    a.cover_url ?? null,
    excerpt:      a.excerpt ?? null,
    tags:         a.tags ?? [],
    published_at: a.published_at ?? null,
    author:       a.author_id ? (authorsMap[a.author_id] ?? null) : null,
  }));

  return { articles, total: count ?? 0 };
}

/** Détail d'un article par slug */
export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .single() as { data: ArticleRow | null; error: unknown };

  if (error || !data) return null;

  let author: Pick<ProfileRow, "id" | "slug" | "first_name" | "last_name" | "avatar_url"> | null = null;
  if (data.author_id) {
    const { data: authorData } = await supabase
      .from("profiles")
      .select("id, slug, first_name, last_name, avatar_url")
      .eq("id", data.author_id)
      .single() as {
        data: Pick<ProfileRow, "id" | "slug" | "first_name" | "last_name" | "avatar_url"> | null;
        error: unknown;
      };
    author = authorData;
  }

  return { ...data, author };
}
