// This Node-only Action has no browser model runtime. Fail on use, not at module load.
const unavailable = (): never => {
  throw new Error("Browser-local models are not available in the starsmith Action");
};
export const webslm = unavailable;
export const createWebslm = unavailable;
export const searchModels = unavailable;
export const CURATED_MODELS = [];
export const DEFAULT_MODEL = undefined;
