export type DocCategory =
  | "Foundations"
  | "Architecture"
  | "Products"
  | "Interactivity"
  | "Release";

export type DocSection = {
  heading: string;
  body: string;
  bullets?: string[];
};

export type DocItem = {
  slug: string;
  title: string;
  description: string;
  category: DocCategory;
  readingTime: string;
  sections: DocSection[];
};
