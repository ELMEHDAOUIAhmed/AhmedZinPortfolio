// Tags used to get a rainbow of per-technology colours. They are now one flat,
// neutral style. Kept only so components not yet rewritten still compile;
// new code should use <TechList /> instead.
export const getTechColor = (_tech: string) =>
  'bg-transparent text-ink-soft border-rule';
