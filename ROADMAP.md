# PageBuilder Roadmap

> Phase 1 (Bug Fixes & Polish) is ✅ complete. Below are the remaining phases.

---

## Phase 2 — Core Feature Gaps (3-5 days)

### Layout Components (Highest Priority)

Currently the canvas is flat — blocks stack vertically with no nesting. Real pages need:

- **Two-column / three-column layout** components
- **Container/Section** wrapper with background, padding, max-width controls
- **Nested drop zones** — each column acts as its own sortable list
- Requires refactoring the flat `PageNode[]` array into a **tree structure**

### Image Upload

Images are currently URL-only. Need:

- File upload via API route (Next.js `/api/upload`)
- Cloud storage integration (Cloudinary, S3, or Vercel Blob)
- Drag-and-drop file upload in the props panel
- Image preview thumbnails and loading states

### Component Spacing / Margin Controls

No way to adjust padding, margin, or spacing on individual blocks. Need:

- A "Spacing" section in the props panel (padding top/right/bottom/left, margin)
- Visual spacing indicators on hover (like browser DevTools)
- Presets: "None", "Small", "Medium", "Large"

### Copy / Paste Components

- `⌘C` / `⌘V` to copy and paste selected components
- Clipboard stored in Zustand (not system clipboard, to preserve structure)
- Cross-page paste (copy from one page, paste in another)

### Global Theme / Styles

- Page-level settings: primary font, heading font, base colors, spacing scale
- CSS variable overrides applied to the canvas `<div>`
- A "Theme" tab in the sidebar or a settings modal

### Page SEO Settings

- Title tag, meta description, OG image per page
- Settings accessible from toolbar or a page settings modal
- Applied when publishing/exporting

---

## Phase 3 — Production Infrastructure (3-5 days)

### Database Backend

Replace `localStorage` (5MB limit, device-specific):
| Option | Pros | Cons |
|--------|------|------|
| **SQLite + Prisma** | Simple, zero config, self-contained | Single server only |
| **Supabase** | Multi-device, auth built-in, realtime | External dependency |
| **PocketBase** | Self-hosted, simple API, auth included | Less ecosystem |

### Authentication

- NextAuth.js or Clerk for user sign-in
- Page ownership (each page belongs to a user)
- Public vs private pages
- Share links with view-only access

### Publish Flow

Currently "Publish" just saves. Need a real publish pipeline:

- **Option A:** Static HTML/CSS export (download as zip)
- **Option B:** Deploy to Vercel/Netlify via API
- **Option C:** Serve published pages from a `/p/[slug]` route
- Version history / rollback support

### Performance Optimization

- **Zustand selectors:** Use shallow equality checks to avoid unnecessary re-renders
- **`React.memo`** on all block components
- **Virtualized canvas:** For pages with 50+ components, use windowing
- **Lazy-load blocks:** Code-split heavy components (e.g., map, video embeds)
- `structuredClone` already done ✅, history cap already done ✅

---

## Phase 4 — Testing & Hardening (2-3 days)

### Unit Tests

- Zustand store actions: `addNode`, `removeNode`, `duplicateNode`, `moveNode`, `undo`, `redo`
- Storage helpers: `savePage`, `loadPage`, `listPages`, `deletePage`
- Component registry: `getComponentEntry`, `getComponentRegistry`

### Integration Tests

- Drag from palette → drops on canvas
- Select component → edit props → verify render updates
- Undo/redo flows with prop changes
- Save → reload → verify persistence

### E2E Tests (Playwright)

- Create new page → add components → save → preview
- Edit existing page → modify → save
- Delete page from dashboard
- Keyboard shortcuts work correctly
- Viewport switching renders correctly

### Accessibility Audit

- `aria-*` labels on all editor controls
- Keyboard-accessible drag (arrow keys to reorder)
- Focus management after delete/duplicate/add
- Color contrast verification for all editor states
- Screen reader announcements for drag operations

### CSS Architecture

Split `globals.css` (1000+ lines) into:

- `tokens.css` — design system variables
- `editor.css` — editor chrome (toolbar, palette, props panel)
- `canvas.css` — canvas and node wrapper styles
- `blocks.css` — block component styles
- `dashboard.css` — dashboard page styles

---

## Priority Recommendation

> **Start with Phase 2**, specifically **Layout Components** — they're the single biggest gap between "prototype" and "usable page builder". Without columns/containers, users can only build single-column stacked pages.
