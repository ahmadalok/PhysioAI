// Simple compile-time feature flags. Flip these to turn features on or off
// without hunting through component code.

// The "Ask AI about your symptoms" Gemini search box in the left panel.
// Set to false to hide it everywhere (the deterministic database search in the
// center keeps working regardless).
export const AI_SEARCH_ENABLED = true

// The fuzzy bobble hat perched on the figure's head, with a tail that swings
// when you move the model. Pure decoration; set to false to remove it.
export const FUZZ_HAT_ENABLED = true
