// Simple compile-time feature flags. Flip these to turn features on or off
// without hunting through component code.

// Guided triage: tap the body, then answer three questions to refine the ranked
// likely conditions. Hidden for now; flip to true to bring the pill back. The
// component and ranking engine stay in the codebase either way.
export const GUIDED_TRIAGE_ENABLED = false

// The fuzzy bobble hat perched on the figure's head, with a tail that swings
// when you move the model. Pure decoration; set to false to remove it.
export const FUZZ_HAT_ENABLED = true
