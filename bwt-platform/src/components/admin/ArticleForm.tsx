"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Banner } from "@/components/ui/Banner";
import type { ActionResult } from "@/lib/actions/auth";
import type { Database } from "@/types/database";

type ArticleRow = Database["public"]["Tables"]["articles"]["Row"];

const ARTICLE_TYPES = [
  { value: "actualite",  label: "Actualité BWT" },
  { value: "portrait",   label: "Portrait de membre" },
  { value: "ressource",  label: "Ressource" },
  { value: "temoignage", label: "Témoignage" },
];

type ArticleFormProps = {
  article?: ArticleRow;
  action: (prev: ActionResult | null, formData: FormData) => Promise<ActionResult>;
};

export function ArticleForm({ article, action }: ArticleFormProps) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState<ActionResult | null, FormData>(action, null);

  useEffect(() => {
    if (state?.success) setTimeout(() => router.push("/admin/actualites"), 1000);
  }, [state, router]);

  return (
    <form action={formAction} className="space-y-6">
      {state?.success && <Banner variant="success">{state.message} Redirection…</Banner>}
      {state && !state.success && <Banner variant="error">{state.error}</Banner>}

      <div className="grid sm:grid-cols-2 gap-5">
        <div className="sm:col-span-2">
          <Input label="Titre" name="title" type="text" required defaultValue={article?.title ?? ""} placeholder="Titre de l'article" />
        </div>

        <div>
          <label htmlFor="art-type" className="block text-sm font-medium text-charcoal-800 mb-1.5">
            Type <span className="text-rose-500" aria-hidden="true">*</span>
          </label>
          <select id="art-type" name="type" required defaultValue={article?.type ?? ""}
            className="h-11 w-full px-3.5 rounded-md border border-neutral-300 bg-white text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 transition-colors">
            <option value="">Sélectionner</option>
            {ARTICLE_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
          </select>
        </div>

        <Input
          label="Extrait (optionnel)"
          name="excerpt"
          type="text"
          defaultValue={article?.excerpt ?? ""}
          placeholder="Résumé affiché dans la liste…"
          hint="Max 160 caractères recommandés."
        />

        <div className="sm:col-span-2">
          <Input
            label="URL de l'image à la une"
            name="cover_url"
            type="url"
            defaultValue={article?.cover_url ?? ""}
            placeholder="https://…"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="art-content" className="block text-sm font-medium text-charcoal-800 mb-1.5">
            Contenu <span className="text-rose-500" aria-hidden="true">*</span>
          </label>
          <textarea
            id="art-content"
            name="content"
            required
            rows={16}
            defaultValue={article?.content ?? ""}
            placeholder="Corps de l'article…"
            className="w-full px-3.5 py-3 rounded-md border border-neutral-300 bg-white text-sm placeholder:text-charcoal-200 focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 resize-y transition-colors font-mono"
          />
          <p className="text-xs text-charcoal-400 mt-1">Le contenu supporte le formatage texte brut.</p>
        </div>

        <div className="sm:col-span-2">
          <Input
            label="Tags (séparés par des virgules)"
            name="tags"
            type="text"
            defaultValue={article?.tags.join(", ") ?? ""}
            placeholder="Communauté, BWT, Tech…"
          />
        </div>
      </div>

      {/* Actions publication */}
      <div className="flex flex-wrap gap-3 pt-2">
        <Button
          type="submit"
          name="action"
          value="publish"
          variant="primary"
          size="md"
          isLoading={isPending}
        >
          {isPending ? "Publication…" : (article?.status === "published" ? "Mettre à jour" : "Publier")}
        </Button>
        <Button
          type="submit"
          name="action"
          value="draft"
          variant="secondary"
          size="md"
          isLoading={isPending}
        >
          Enregistrer en brouillon
        </Button>
        {article?.status === "published" && (
          <Button
            type="submit"
            name="action"
            value="unpublish"
            variant="ghost"
            size="md"
            className="text-warning-700 hover:bg-warning-50"
          >
            Dépublier
          </Button>
        )}
        <Button as="a" href="/admin/actualites" variant="ghost" size="md">Annuler</Button>
      </div>
    </form>
  );
}
