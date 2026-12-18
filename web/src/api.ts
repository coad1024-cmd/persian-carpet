import type { CompilationBundle, CompileImageParams, ParetoResult, PresetsResponse } from "./types";

async function handleJson<T>(res: Response): Promise<T> {
  const data = await res.json();
  if (!res.ok) {
    const msg = data?.line ? `Line ${data.line}: ${data.error}` : data?.error || "Request failed";
    throw new Error(msg);
  }
  return data as T;
}

export async function fetchPresets(): Promise<PresetsResponse> {
  const res = await fetch("/api/presets");
  return handleJson<PresetsResponse>(res);
}

export async function compileImage(params: CompileImageParams): Promise<CompilationBundle> {
  const res = await fetch("/api/compile-image", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(params),
  });
  return handleJson<CompilationBundle>(res);
}

export async function compileTalim(
  talimDsl: string,
  laborPreset: string,
  pileYarnTex: number
): Promise<CompilationBundle> {
  const res = await fetch("/api/compile-talim", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      talim_dsl: talimDsl,
      labor_preset: laborPreset,
      pile_yarn_tex: pileYarnTex,
    }),
  });
  return handleJson<CompilationBundle>(res);
}

export async function runParetoSweep(params: {
  preset: string;
  image_base64?: string | null;
  physical_width_inches: number;
  physical_height_inches: number;
  num_colors: number;
  lambda_transition: number;
  use_heritage_palette: boolean;
  labor_preset: string;
}): Promise<ParetoResult> {
  const res = await fetch("/api/kpsi-pareto", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(params),
  });
  return handleJson<ParetoResult>(res);
}
