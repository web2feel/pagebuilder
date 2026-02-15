import type React from "react";

/* ─── Prop Field Schema ────────────────────────────────────────── */

export type PropFieldType =
  | "text"
  | "textarea"
  | "number"
  | "checkbox"
  | "select"
  | "color"
  | "image";

export interface SelectOption {
  label: string;
  value: string;
}

export interface PropField {
  name: string;
  label: string;
  type: PropFieldType;
  defaultValue?: unknown;
  options?: SelectOption[]; // for "select" type
  min?: number; // for "number" type
  max?: number; // for "number" type
  step?: number; // for "number" type
  placeholder?: string;
}

/* ─── Component Registry ───────────────────────────────────────── */

export interface ComponentRegistryEntry {
  label: string;
  icon: React.ReactNode;
  category: "Layout" | "Content" | "Media" | "Form";
  defaultProps: Record<string, unknown>;
  propSchema: PropField[];
  render: React.ComponentType<Record<string, unknown>>;
}

/* ─── Page Data Model ──────────────────────────────────────────── */

export interface PageNode {
  id: string;
  type: string; // key in component registry
  props: Record<string, unknown>;
}

export interface PageData {
  id: string;
  title: string;
  slug: string;
  nodes: PageNode[];
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

/* ─── Editor State ─────────────────────────────────────────────── */

export type Viewport = "mobile" | "tablet" | "desktop";

export interface EditorState {
  // Page metadata
  pageId: string;
  pageTitle: string;

  // Canvas state
  nodes: PageNode[];
  selectedNodeId: string | null;
  viewport: Viewport;

  // History (undo / redo)
  past: PageNode[][];
  future: PageNode[][];
  dirty: boolean;

  // Internal
  _pushHistory: () => void;

  // Actions
  addNode: (type: string, index?: number) => void;
  removeNode: (id: string) => void;
  duplicateNode: (id: string) => void;
  updateNodeProps: (id: string, props: Record<string, unknown>) => void;
  updateNodePropsQuiet: (id: string, props: Record<string, unknown>) => void;
  moveNode: (fromIndex: number, toIndex: number) => void;
  selectNode: (id: string | null) => void;
  setViewport: (vp: Viewport) => void;
  setPageTitle: (title: string) => void;
  undo: () => void;
  redo: () => void;
  loadPage: (data: PageData) => void;
  resetEditor: () => void;
  markDirty: () => void;
  markClean: () => void;
}
