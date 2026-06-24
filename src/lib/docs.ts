import { docs } from "@/data/docs";
import type { DocItem } from "@/types/docs";

export function getAllDocs(): DocItem[] {
  return docs;
}

export function getDocSlugs(): string[] {
  return docs.map((doc) => doc.slug);
}

export function getDocBySlug(slug: string): DocItem | undefined {
  return docs.find((doc) => doc.slug === slug);
}
