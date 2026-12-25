const SHAPES = {
  book: <path d="M12 6c-2-1.700-5-2-9-2v14c4 0 7 .3 9 2 2-1.700 5-2 9-2V4c-4 0-7 .3-9 2Zm0 0v14" />,
  quill: <path d="M4 20c2-8 7-15 16-16 0 6-4 11-11 12M4 20l5-6m0 2 4-5M13 20h7" />,
  compass: <><circle cx="12" cy="12" r="7" /><path d="m12 2 2 8 8 2-8 2-2 8-2-8-8-2 8-2Z" /></>,
  atom: <><circle cx="12" cy="12" r="1.500" /><ellipse cx="12" cy="12" rx="10" ry="4" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" /></>,
};
export type IconName = keyof typeof SHAPES;

/** A small line drawing in the color of the text around it. */
export const Icon = ({ name }: { name: IconName }) => (
  <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{SHAPES[name]}</svg>
);
