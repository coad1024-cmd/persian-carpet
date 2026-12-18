export type KnotType = "senneh" | "ghiordes";
export type WeftMode = "single" | "double";
export type ExecutionMode = "single_ltr" | "two_weaver_inward";
export type LoomPhase =
  | "KNOTTING"
  | "WEFT_PASS_1"
  | "WEFT_PASS_2"
  | "BEAT_UP"
  | "SHEAR"
  | "COMPLETE";

export interface DiacriticSpec {
  mark: string;
  position: "above" | "below";
}

export interface ColorEntry {
  code: string;
  hex: string;
  name: string;
  kashmiri_name: string | null;
  diacritic: DiacriticSpec;
}

export interface CarpetSpec {
  title: string;
  width_knots: number;
  height_knots: number;
  warp_kpsi: number;
  weft_kpsi: number;
  alch_size: number;
  knot_type: KnotType;
  weft_mode: WeftMode;
  execution_mode: ExecutionMode;
  pile_height_mm: number;
}

export interface TalimRowToken {
  kind: "run" | "macro";
  count: number | null;
  color_code: string | null;
  op: string | null;
}

export interface CompiledRow {
  weave_row: number;
  repeat_of_prev: boolean;
  blocks: TalimRowToken[][];
  row_svg: string;
  full_chant: string;
  left_chant: string | null;
  right_chant: string | null;
}

export interface ComplexityMetrics {
  height: number;
  width: number;
  total_knots: number;
  instruction_count: number;
  complexity_index: number;
  compressed_instruction_count: number;
  poras_savings_fraction: number;
  single_knot_runs: number;
  max_runs_per_row: number;
  mean_runs_per_row: number;
  active_colors_used: number;
}

export interface ColorYarnUsage {
  code: string;
  name: string;
  kashmiri_name: string | null;
  hex: string;
  knot_count: number;
  fraction: number;
  estimated_length_m: number;
  estimated_mass_g: number;
}

export interface MaterialEstimate {
  per_color: ColorYarnUsage[];
  total_pile_length_m: number;
  total_pile_mass_g: number;
  warp_length_m: number;
  warp_mass_g: number;
  weft_length_m: number;
  weft_mass_g: number;
}

export interface LaborEstimate {
  profile_name: string;
  knotting_hours: number;
  color_switch_hours: number;
  weft_beat_shear_hours: number;
  total_weaver_hours: number;
  wall_clock_hours: number;
  estimated_days: number;
}

export interface ReconstructionMetrics {
  mean_delta_e2000: number;
  p95_delta_e2000: number;
  max_delta_e2000: number;
  rmse_rgb: number;
  psnr_db: number;
  ssim: number;
}

export interface KpsiSweepPoint {
  kpsi: number;
  width_knots: number;
  height_knots: number;
  total_knots: number;
  instruction_count: number;
  complexity_index: number;
  mean_delta_e2000: number;
  ssim: number;
  estimated_days: number;
}

export interface ParetoResult {
  points: KpsiSweepPoint[];
  recommended_kpsi: number;
  target_met: boolean;
  rationale: string;
}

export interface CompilationBundle {
  spec: CarpetSpec;
  palette: ColorEntry[];
  knot_matrix: number[][];
  reconstructed_data_url: string;
  target_data_url: string | null;
  delta_e_map: number[][] | null;
  talim_dsl: string;
  talim_scroll_svg: string;
  rows: CompiledRow[];
  complexity: ComplexityMetrics;
  materials: MaterialEstimate;
  labor: LaborEstimate;
  reconstruction: ReconstructionMetrics | null;
  pareto?: ParetoResult;
}

export interface PresetsResponse {
  generators: { id: string; label: string }[];
  labor_profiles: Record<string, { name: string; knots_per_hour_base: number; num_weavers: number }>;
  heritage_palette: ColorEntry[];
}

export interface CompileImageParams {
  preset: string;
  image_base64?: string | null;
  title: string;
  width_knots: number;
  height_knots: number;
  kpsi: number;
  alch_size: number;
  knot_type: KnotType;
  weft_mode: WeftMode;
  execution_mode: ExecutionMode;
  pile_height_mm: number;
  num_colors: number;
  lambda_transition: number;
  compress_poras_petth: boolean;
  use_heritage_palette: boolean;
  labor_preset: string;
  pile_yarn_tex: number;
  run_pareto: boolean;
  resample_mode: "crisp" | "area";
}
