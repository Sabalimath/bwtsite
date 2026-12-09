"use client";

import { useState, useActionState } from "react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Banner } from "@/components/ui/Banner";
import { upsertProject, deleteProject } from "@/lib/actions/profile";
import type { ActionResult } from "@/lib/actions/auth";
import type { Database } from "@/types/database";

type ProjectRow = Database["public"]["Tables"]["projects"]["Row"];

type ProjectFormProps = {
  project?: ProjectRow;
  sortOrder: number;
  onCancel?: () => void;
};

function ProjectForm({ project, sortOrder, onCancel }: ProjectFormProps) {
  const [state, formAction, isPending] = useActionState<ActionResult | null, FormData>(
    upsertProject,
    null,
  );

  const fieldErrors = state && !state.success ? state.fieldErrors : undefined;

  return (
    <form action={formAction} className="space-y-4 bg-neutral-50 border border-neutral-200 rounded-xl p-5">
      {project && <input type="hidden" name="project_id" value={project.id} />}
      <input type="hidden" name="sort_order" value={sortOrder} />

      {state?.success && <Banner variant="success">{state.message}</Banner>}
      {state && !state.success && <Banner variant="error">{state.error}</Banner>}

      <Input
        label="Titre du projet"
        name="title"
        type="text"
        required
        defaultValue={project?.title ?? ""}
        placeholder="Nom de votre projet"
        error={fieldErrors?.["title"]?.[0]}
      />

      <div>
        <label htmlFor={`desc-${project?.id ?? "new"}`} className="block text-sm font-medium text-charcoal-800 mb-1.5">
          Description
        </label>
        <textarea
          id={`desc-${project?.id ?? "new"}`}
          name="description"
          rows={3}
          maxLength={300}
          defaultValue={project?.description ?? ""}
          placeholder="Courte description du projet (optionnel)…"
          className="w-full px-3.5 py-3 rounded-md border border-neutral-300 bg-white text-sm text-charcoal-800 placeholder:text-charcoal-200 focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 resize-none transition-colors"
        />
      </div>

      <Input
        label="Lien vers le projet (optionnel)"
        name="url"
        type="url"
        defaultValue={project?.url ?? ""}
        placeholder="https://…"
        error={fieldErrors?.["url"]?.[0]}
      />

      <div className="flex gap-2">
        <Button type="submit" variant="primary" size="sm" isLoading={isPending}>
          {isPending ? "Enregistrement…" : (project ? "Mettre à jour" : "Ajouter")}
        </Button>
        {onCancel && (
          <Button type="button" variant="ghost" size="sm" onClick={onCancel}>
            Annuler
          </Button>
        )}
      </div>
    </form>
  );
}

export function ProfileProjectsSection({ projects }: { projects: ProjectRow[] }) {
  const [editingId, setEditingId]       = useState<string | null>(null);
  const [showNew,   setShowNew]         = useState(false);
  const [deleting,  setDeleting]        = useState<string | null>(null);
  const [deleteError, setDeleteError]   = useState<string | null>(null);

  const handleDelete = async (projectId: string) => {
    setDeleting(projectId);
    setDeleteError(null);
    const result = await deleteProject(projectId);
    if (!result.success) setDeleteError(result.error);
    setDeleting(null);
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h2 className="font-display text-lg font-bold text-charcoal-900 mb-1">
          Projets & réalisations
        </h2>
        <p className="text-sm text-charcoal-400">
          Présentez jusqu'à 5 projets sur votre profil public.
        </p>
      </div>

      {deleteError && <Banner variant="error">{deleteError}</Banner>}

      {/* Liste des projets existants */}
      <div className="space-y-3">
        {projects.map((project, idx) => (
          <div key={project.id}>
            {editingId === project.id ? (
              <ProjectForm
                project={project}
                sortOrder={idx}
                onCancel={() => setEditingId(null)}
              />
            ) : (
              <div className="bg-white border border-neutral-200 rounded-xl p-5 flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <p className="font-display text-sm font-semibold text-charcoal-900 mb-1">
                    {project.title}
                  </p>
                  {project.description && (
                    <p className="text-xs text-charcoal-400 leading-relaxed mb-2">
                      {project.description}
                    </p>
                  )}
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-rose-600 hover:text-rose-700 transition-colors"
                    >
                      Voir le projet →
                    </a>
                  )}
                </div>
                <div className="flex gap-1 flex-shrink-0">
                  <button
                    type="button"
                    onClick={() => setEditingId(project.id)}
                    className="h-8 px-3 rounded-md text-xs font-medium text-charcoal-600 hover:bg-neutral-100 transition-colors"
                    aria-label="Modifier"
                  >
                    Modifier
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(project.id)}
                    disabled={deleting === project.id}
                    className="h-8 px-3 rounded-md text-xs font-medium text-error-600 hover:bg-error-50 transition-colors disabled:opacity-50"
                    aria-label="Supprimer"
                  >
                    {deleting === project.id ? "…" : "Supprimer"}
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Formulaire nouveau projet */}
      {showNew ? (
        <ProjectForm
          sortOrder={projects.length}
          onCancel={() => setShowNew(false)}
        />
      ) : (
        projects.length < 5 && (
          <Button
            type="button"
            variant="secondary"
            size="md"
            onClick={() => setShowNew(true)}
          >
            + Ajouter un projet
          </Button>
        )
      )}

      {projects.length >= 5 && !showNew && (
        <p className="text-xs text-charcoal-400">
          Vous avez atteint la limite de 5 projets.
        </p>
      )}
    </div>
  );
}
