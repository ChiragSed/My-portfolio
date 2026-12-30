import type { SupabaseClient } from "@supabase/supabase-js";

export async function uploadPortfolioAsset(
  supabase: SupabaseClient,
  file: File,
  folder: "resumes" | "thumbnails" | "logos"
): Promise<{ publicUrl: string | null; error: string | null }> {
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
  const filePath = `${folder}/${Date.now()}-${safeName}`;

  const { error: uploadError } = await supabase.storage
    .from("portfolio-assets")
    .upload(filePath, file, {
      cacheControl: "3600",
      upsert: true,
    });

  if (uploadError) {
    return { publicUrl: null, error: uploadError.message };
  }

  const { data } = supabase.storage
    .from("portfolio-assets")
    .getPublicUrl(filePath);

  return { publicUrl: data.publicUrl, error: null };
}
