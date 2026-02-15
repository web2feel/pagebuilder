import type { PageData } from "./types";

const STORAGE_KEY = "pagebuilder_pages";

function getAll(): PageData[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveAll(pages: PageData[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(pages));
}

export function listPages(): PageData[] {
  return getAll().sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
  );
}

export function getPage(id: string): PageData | null {
  return getAll().find((p) => p.id === id) ?? null;
}

export function savePage(page: PageData): void {
  const pages = getAll();
  const idx = pages.findIndex((p) => p.id === page.id);
  const updated = { ...page, updatedAt: new Date().toISOString() };
  if (idx >= 0) {
    pages[idx] = updated;
  } else {
    pages.push(updated);
  }
  saveAll(pages);
}

export function deletePage(id: string): void {
  saveAll(getAll().filter((p) => p.id !== id));
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
