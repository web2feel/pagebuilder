import { create } from "zustand";
import { nanoid } from "nanoid";
import type { EditorState, PageNode, PageData, Viewport } from "./types";
import { getComponentRegistry } from "./registry";

const MAX_HISTORY = 50;

function snapshot(nodes: PageNode[]): PageNode[] {
  return structuredClone(nodes);
}

export const useEditorStore = create<EditorState>((set, get) => ({
  pageId: "",
  pageTitle: "Untitled Page",

  nodes: [],
  selectedNodeId: null,
  viewport: "desktop" as Viewport,

  past: [],
  future: [],
  dirty: false,

  /* ─── helpers ──────────────────────────────────────────────── */

  _pushHistory() {
    const { nodes, past } = get();
    const newPast = [...past, snapshot(nodes)];
    if (newPast.length > MAX_HISTORY)
      newPast.splice(0, newPast.length - MAX_HISTORY);
    set({ past: newPast, future: [], dirty: true });
  },

  /* ─── actions ──────────────────────────────────────────────── */

  addNode(type: string, index?: number) {
    const registry = getComponentRegistry();
    const entry = registry.get(type);
    if (!entry) return;

    get()._pushHistory();
    const { nodes } = get();
    const newNode: PageNode = {
      id: nanoid(10),
      type,
      props: { ...entry.defaultProps },
    };

    const updated = [...nodes];
    if (index !== undefined && index >= 0 && index <= updated.length) {
      updated.splice(index, 0, newNode);
    } else {
      updated.push(newNode);
    }

    set({
      nodes: updated,
      selectedNodeId: newNode.id,
    });
  },

  removeNode(id: string) {
    get()._pushHistory();
    const { nodes, selectedNodeId } = get();
    set({
      nodes: nodes.filter((n) => n.id !== id),
      selectedNodeId: selectedNodeId === id ? null : selectedNodeId,
    });
  },

  duplicateNode(id: string) {
    get()._pushHistory();
    const { nodes } = get();
    const idx = nodes.findIndex((n) => n.id === id);
    if (idx < 0) return;

    const original = nodes[idx];
    const clone: PageNode = {
      id: nanoid(10),
      type: original.type,
      props: { ...original.props },
    };

    const updated = [...nodes];
    updated.splice(idx + 1, 0, clone);

    set({
      nodes: updated,
      selectedNodeId: clone.id,
    });
  },

  updateNodeProps(id: string, props: Record<string, unknown>) {
    get()._pushHistory();
    const { nodes } = get();
    set({
      nodes: nodes.map((n) =>
        n.id === id ? { ...n, props: { ...n.props, ...props } } : n,
      ),
    });
  },

  /** Update props WITHOUT pushing undo history — use for live typing */
  updateNodePropsQuiet(id: string, props: Record<string, unknown>) {
    const { nodes } = get();
    set({
      nodes: nodes.map((n) =>
        n.id === id ? { ...n, props: { ...n.props, ...props } } : n,
      ),
      dirty: true,
    });
  },

  moveNode(fromIndex: number, toIndex: number) {
    if (fromIndex === toIndex) return;
    get()._pushHistory();
    const { nodes } = get();
    const updated = [...nodes];
    const [moved] = updated.splice(fromIndex, 1);
    updated.splice(toIndex, 0, moved);

    set({ nodes: updated });
  },

  selectNode(id: string | null) {
    set({ selectedNodeId: id });
  },

  setViewport(vp: Viewport) {
    set({ viewport: vp });
  },

  setPageTitle(title: string) {
    set({ pageTitle: title });
  },

  undo() {
    const { past, nodes, future } = get();
    if (past.length === 0) return;

    const prev = past[past.length - 1];
    set({
      past: past.slice(0, -1),
      nodes: prev,
      future: [snapshot(nodes), ...future],
      selectedNodeId: null,
    });
  },

  redo() {
    const { past, nodes, future } = get();
    if (future.length === 0) return;

    const next = future[0];
    set({
      future: future.slice(1),
      nodes: next,
      past: [...past, snapshot(nodes)],
      selectedNodeId: null,
    });
  },

  markDirty() {
    set({ dirty: true });
  },

  markClean() {
    set({ dirty: false });
  },

  loadPage(data: PageData) {
    set({
      pageId: data.id,
      pageTitle: data.title,
      nodes: data.nodes,
      selectedNodeId: null,
      past: [],
      future: [],
      dirty: false,
    });
  },

  resetEditor() {
    set({
      pageId: "",
      pageTitle: "Untitled Page",
      nodes: [],
      selectedNodeId: null,
      viewport: "desktop",
      past: [],
      future: [],
      dirty: false,
    });
  },
}));
