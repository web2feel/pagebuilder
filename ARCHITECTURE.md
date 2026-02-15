# Custom Drag-and-Drop Page Builder

Build a fully custom page builder from scratch — no third-party builder libraries. Users drag React components onto a canvas, configure their props via a sidebar panel, preview in different viewports, and publish the final page.

---

## Architecture Overview

```mermaid
graph TB
    subgraph Editor["Editor Shell"]
        LP["Left Panel<br/>Component Palette"]
        CV["Canvas<br/>(iframe or div)"]
        RP["Right Panel<br/>Props Editor"]
        TB["Toolbar<br/>Undo · Redo · Viewport · Preview · Publish"]
    end

    subgraph Engine["Core Engine"]
        REG["Component Registry"]
        STORE["Zustand Store<br/>(page tree, selection, history)"]
        SER["Serializer<br/>JSON ↔ React"]
    end

    LP -- drag component --> CV
    CV -- select node --> RP
    RP -- update props --> STORE
    STORE -- re-render --> CV
    REG -- schema --> LP
    REG -- schema --> RP
    STORE -- serialize --> SER
```

## Tech Stack

| Layer       | Choice                                | Why                                                     |
| ----------- | ------------------------------------- | ------------------------------------------------------- |
| Framework   | **Next.js 15 App Router**             | SSR for published pages, file-based routing, API routes |
| Language    | **TypeScript**                        | Type-safe component registry and prop schemas           |
| Drag & Drop | **@dnd-kit/core + @dnd-kit/sortable** | Modern, performant, great React integration             |
| State       | **Zustand**                           | Lightweight, supports middleware for undo/redo          |
| IDs         | **nanoid**                            | Compact unique IDs for each node                        |
| Styling     | **Vanilla CSS + CSS Variables**       | Full control, premium dark theme                        |
| Icons       | **Lucide React**                      | Clean, consistent icon set                              |
| Storage     | **localStorage** (MVP) → DB later     | Quick iteration, no backend needed                      |

## Data Model

### Component Registry Entry

Each registered component declares its prop schema so the editor can auto-generate the sidebar form:

```ts
interface ComponentRegistryEntry {
  label: string; // Display name in palette
  icon: React.ReactNode; // Icon for palette card
  category: string; // "Layout" | "Content" | "Media" | "Form"
  defaultProps: Record<string, any>;
  propSchema: PropField[]; // Drives the right sidebar
  render: React.ComponentType<any>;
}

interface PropField {
  name: string;
  label: string;
  type:
    | "text"
    | "textarea"
    | "number"
    | "checkbox"
    | "select"
    | "color"
    | "image";
  defaultValue?: any;
  options?: { label: string; value: string }[]; // for "select"
}
```

### Page Tree Node

The canvas state is a flat-ish ordered array of nodes:

```ts
interface PageNode {
  id: string; // nanoid
  type: string; // key in component registry
  props: Record<string, any>;
  parentId: string | null; // for nested layouts (future)
}

interface PageData {
  id: string;
  title: string;
  slug: string;
  nodes: PageNode[];
  createdAt: string;
  updatedAt: string;
}
```

### Editor State (Zustand)

```ts
interface EditorState {
  // Page data
  pages: PageData[];
  currentPageId: string | null;

  // Canvas state
  nodes: PageNode[];
  selectedNodeId: string | null;
  viewport: "mobile" | "tablet" | "desktop";

  // History (undo/redo)
  history: PageNode[][];
  historyIndex: number;

  // Actions
  addNode: (type: string, index?: number) => void;
  removeNode: (id: string) => void;
  updateNodeProps: (id: string, props: Partial<Record<string, any>>) => void;
  moveNode: (activeId: string, overId: string) => void;
  selectNode: (id: string | null) => void;
  setViewport: (vp: "mobile" | "tablet" | "desktop") => void;
  undo: () => void;
  redo: () => void;
  savePage: () => void;
  loadPage: (id: string) => void;
}
```

---

## Proposed Changes

### Project Scaffolding

#### [NEW] Next.js 15 project at `/Volumes/External-SSD/AI-Stuff/antigravity/pagebuilder`

Initialize via `npx create-next-app@latest` with App Router, TypeScript, ESLint, no Tailwind (vanilla CSS).

---

### Core Engine (`src/lib/`)

#### [NEW] [registry.ts](file:///Volumes/External-SSD/AI-Stuff/antigravity/pagebuilder/src/lib/registry.ts)

Component registry — a `Map<string, ComponentRegistryEntry>` with a `registerComponent()` helper. Ships with **8 starter components**:

| Component   | Category | Key Props                                                    |
| ----------- | -------- | ------------------------------------------------------------ |
| **Heading** | Content  | `text`, `level` (h1–h6), `align`                             |
| **Text**    | Content  | `content`, `align`, `fontSize`                               |
| **Button**  | Content  | `label`, `variant`, `url`, `fullWidth`                       |
| **Image**   | Media    | `src`, `alt`, `objectFit`, `borderRadius`                    |
| **Spacer**  | Layout   | `height`                                                     |
| **Divider** | Layout   | `color`, `thickness`                                         |
| **Card**    | Content  | `title`, `description`, `imageUrl`, `buttonLabel`            |
| **Hero**    | Content  | `title`, `subtitle`, `backgroundImage`, `ctaLabel`, `ctaUrl` |

#### [NEW] [store.ts](file:///Volumes/External-SSD/AI-Stuff/antigravity/pagebuilder/src/lib/store.ts)

Zustand store with all editor state and actions. Includes undo/redo via a history array middleware.

#### [NEW] [types.ts](file:///Volumes/External-SSD/AI-Stuff/antigravity/pagebuilder/src/lib/types.ts)

All shared TypeScript interfaces (`PageNode`, `PageData`, `PropField`, `ComponentRegistryEntry`, `EditorState`).

#### [NEW] [storage.ts](file:///Volumes/External-SSD/AI-Stuff/antigravity/pagebuilder/src/lib/storage.ts)

localStorage helpers for saving/loading pages (`savePageToStorage`, `loadPageFromStorage`, `listPages`, `deletePage`).

---

### Starter Components (`src/components/blocks/`)

#### [NEW] 8 component files

Each is a clean React component styled with CSS modules:
`Heading.tsx`, `TextBlock.tsx`, `ButtonBlock.tsx`, `ImageBlock.tsx`, `Spacer.tsx`, `Divider.tsx`, `Card.tsx`, `Hero.tsx`

---

### Editor UI (`src/components/editor/`)

#### [NEW] [EditorShell.tsx](file:///Volumes/External-SSD/AI-Stuff/antigravity/pagebuilder/src/components/editor/EditorShell.tsx)

Top-level editor layout — three-column grid: left sidebar (260px) | canvas (flex) | right sidebar (300px). Wraps everything in the `DndContext` provider from dnd-kit.

#### [NEW] [Toolbar.tsx](file:///Volumes/External-SSD/AI-Stuff/antigravity/pagebuilder/src/components/editor/Toolbar.tsx)

Horizontal toolbar above the canvas:

- **Page title** (editable inline)
- **Viewport switcher** — three icon buttons (phone / tablet / monitor) that resize the canvas iframe/container
- **Undo / Redo** buttons (disabled when at stack boundary)
- **Preview** button → opens preview route in new tab
- **Publish** button → saves and marks page as published

#### [NEW] [ComponentPalette.tsx](file:///Volumes/External-SSD/AI-Stuff/antigravity/pagebuilder/src/components/editor/ComponentPalette.tsx)

Left sidebar listing all registered components grouped by category. Each card is a **draggable** (via `useDraggable` from dnd-kit). Shows icon + label. Includes a search/filter input.

#### [NEW] [Canvas.tsx](file:///Volumes/External-SSD/AI-Stuff/antigravity/pagebuilder/src/components/editor/Canvas.tsx)

Central canvas area. Renders all page nodes in order. Each rendered component is wrapped in a **sortable item** (via `useSortable`). The entire list is a `SortableContext`. Features:

- Click a node → selects it (blue outline + handles)
- Hover → subtle highlight
- Drop zone placeholder when dragging from palette
- Viewport-aware width container (375px / 768px / 1280px / 100%)

#### [NEW] [NodeWrapper.tsx](file:///Volumes/External-SSD/AI-Stuff/antigravity/pagebuilder/src/components/editor/NodeWrapper.tsx)

Wraps each rendered node on the canvas. Shows:

- Selection border (blue glow)
- Floating label (component type name)
- Delete button (top-right, on hover/select)
- Drag handle (left edge, on hover/select)

#### [NEW] [PropsPanel.tsx](file:///Volumes/External-SSD/AI-Stuff/antigravity/pagebuilder/src/components/editor/PropsPanel.tsx)

Right sidebar. When a node is selected, looks up its type in the registry, reads `propSchema`, and renders the appropriate form fields:

- `text` → `<input type="text">`
- `textarea` → `<textarea>`
- `number` → `<input type="number">`
- `checkbox` → toggle switch
- `select` → `<select>` dropdown
- `color` → color picker input
- `image` → URL input with preview thumbnail

Shows "Select a component" empty state when nothing is selected.

#### [NEW] [DropIndicator.tsx](file:///Volumes/External-SSD/AI-Stuff/antigravity/pagebuilder/src/components/editor/DropIndicator.tsx)

Visual blue line indicator showing where a dragged component will land.

---

### Pages (App Router)

#### [NEW] [app/page.tsx](file:///Volumes/External-SSD/AI-Stuff/antigravity/pagebuilder/src/app/page.tsx)

Dashboard / home page — lists all saved pages as cards. Each card shows title, last modified, and actions (edit, preview, delete). "Create New Page" button.

#### [NEW] [app/editor/[id]/page.tsx](file:///Volumes/External-SSD/AI-Stuff/antigravity/pagebuilder/src/app/editor/[id]/page.tsx)

Editor route — loads page data by ID, renders `<EditorShell />`. New pages get a fresh UUID.

#### [NEW] [app/preview/[id]/page.tsx](file:///Volumes/External-SSD/AI-Stuff/antigravity/pagebuilder/src/app/preview/[id]/page.tsx)

Preview route — renders the page's node tree using the component registry, no editor chrome. Full-width, clean render.

---

### Styling (`src/styles/`)

#### [NEW] [globals.css](file:///Volumes/External-SSD/AI-Stuff/antigravity/pagebuilder/src/styles/globals.css)

Design system with CSS variables:

- **Dark theme** for the editor shell (slate/zinc palette)
- **Light canvas** (the actual page content renders on white)
- Typography using Inter from Google Fonts
- Smooth transitions, glassmorphism effects for panels
- Consistent spacing scale

#### [NEW] [editor.css](file:///Volumes/External-SSD/AI-Stuff/antigravity/pagebuilder/src/styles/editor.css)

All editor layout and component styles.

---

## User Review Required

> [!IMPORTANT]
> **No third-party builder libraries** — the entire drag-and-drop editor, canvas, toolbar, and props panel are built from scratch using only `@dnd-kit` for the DnD primitives.

> [!NOTE]
> **Storage is localStorage for MVP.** Pages are saved as JSON in the browser. A database backend (e.g. Supabase, Prisma + SQLite) can be added later without changing the editor architecture — just swap the `storage.ts` functions.

> [!NOTE]
> **8 starter components** are included. Adding new components is as simple as: (1) create the React component, (2) register it in the registry with prop schema. The editor sidebar auto-generates the props form.

---

## Verification Plan

### Browser Testing (Primary)

Since this is a visual editor, verification is primarily browser-based:

1. **Dev Server Starts** — Run `npm run dev`, verify no build errors, navigate to `http://localhost:3000`
2. **Dashboard Loads** — Home page shows "Create New Page" button and empty state
3. **Editor Loads** — Click "Create New Page", verify three-column layout appears (palette | canvas | props panel)
4. **Drag & Drop Works** — Drag a "Heading" component from the palette onto the canvas, verify it renders
5. **Selection Works** — Click the heading on the canvas, verify blue outline appears and right sidebar shows prop fields
6. **Props Editing** — Change the heading text in the right sidebar, verify canvas updates in real-time
7. **Viewport Switching** — Click mobile/tablet/desktop buttons, verify canvas width changes
8. **Reorder** — Add multiple components, drag to reorder them on the canvas
9. **Undo/Redo** — Make changes, click undo, verify state reverts, click redo
10. **Delete** — Select a component, click delete, verify it disappears
11. **Save & Reload** — Make changes, refresh the page, verify changes persist
12. **Preview** — Click Preview, verify page renders without editor chrome
13. **Page Management** — From dashboard, edit and delete pages

### Build Verification

```bash
npm run build
```

Verify the production build completes without errors.
