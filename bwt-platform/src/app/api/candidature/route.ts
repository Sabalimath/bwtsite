import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { candidatureSchema } from "@/lib/validations/candidature";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validation Zod (sans les champs consentement — déjà vérifiés côté client)
    const parsed = candidatureSchema.omit({ cgu_accepted: true, consent_data: true }).safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Données invalides", details: parsed.error.flatten().fieldErrors },
        { status: 400 },
      );
    }

    const supabase = await createClient();

    const insertData = {
      first_name:       parsed.data.first_name,
      last_name:        parsed.data.last_name,
      email:            parsed.data.email,
      country:          parsed.data.country,
      city:             parsed.data.city ?? null,
      domain:           parsed.data.domain,
      experience_level: parsed.data.experience_level,
      bio:              parsed.data.bio,
      linkedin_url:     parsed.data.linkedin_url ?? null,
      how_found_bwt:    parsed.data.how_found_bwt ?? null,
      motivation:       parsed.data.motivation,
    };

    /**
     * NOTE: Les types Supabase sont définis manuellement (non auto-générés).
     * Le type .insert() retourne `never` car le typage manuel est incomplet.
     * Ce cast sera supprimé après `supabase gen types typescript`.
     */
    const insertQuery = supabase.from("candidatures").insert(
      // @ts-expect-error — Types manuels incomplets, sera corrigé par supabase gen types
      insertData,
    );
    const { error } = await insertQuery;

    if (error) {
      // Contrainte unique sur l'email
      if (error.code === "23505") {
        return NextResponse.json(
          { error: "Une candidature est déjà associée à cet email." },
          { status: 409 },
        );
      }
      console.error("[API /api/candidature] insert error:", error.message);
      return NextResponse.json(
        { error: "Une erreur est survenue lors de l'enregistrement de votre candidature." },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (err) {
    console.error("[API /api/candidature] unexpected error:", err);
    return NextResponse.json(
      { error: "Erreur interne du serveur." },
      { status: 500 },
    );
  }
}
