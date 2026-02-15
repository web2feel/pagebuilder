"use client";

import { useCallback, useEffect, useState } from "react";
import {
    DndContext,
    DragOverlay,
    PointerSensor,
    useSensor,
    useSensors,
    type DragStartEvent,
    type DragEndEvent,
} from "@dnd-kit/core";
import { useEditorStore } from "@/lib/store";
import { getComponentEntry } from "@/lib/registry";
import ComponentPalette from "./ComponentPalette";
import Canvas from "./Canvas";
import PropsPanel from "./PropsPanel";
import Toolbar from "./Toolbar";
import { savePage, slugify } from "@/lib/storage";
import { ToastProvider, useToast } from "./Toast";
import type { PageData } from "@/lib/types";

function EditorInner() {
    const [activeId, setActiveId] = useState<string | null>(null);
    const [activeType, setActiveType] = useState<string | null>(null);

    const nodes = useEditorStore((s) => s.nodes);
    const addNode = useEditorStore((s) => s.addNode);
    const moveNode = useEditorStore((s) => s.moveNode);
    const pageId = useEditorStore((s) => s.pageId);
    const pageTitle = useEditorStore((s) => s.pageTitle);
    const selectedNodeId = useEditorStore((s) => s.selectedNodeId);
    const removeNode = useEditorStore((s) => s.removeNode);
    const duplicateNode = useEditorStore((s) => s.duplicateNode);
    const selectNode = useEditorStore((s) => s.selectNode);
    const undo = useEditorStore((s) => s.undo);
    const redo = useEditorStore((s) => s.redo);
    const dirty = useEditorStore((s) => s.dirty);
    const markClean = useEditorStore((s) => s.markClean);

    const { showToast } = useToast();

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: { distance: 5 },
        })
    );

    /* ─── Save ────────────────────────────────────────────────── */

    const handleSave = useCallback(() => {
        const page: PageData = {
            id: pageId,
            title: pageTitle,
            slug: slugify(pageTitle),
            nodes,
            published: false,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };
        savePage(page);
        markClean();
        showToast("Page saved successfully");
    }, [pageId, pageTitle, nodes, markClean, showToast]);

    const handlePreview = useCallback(() => {
        handleSave();
        window.open(`/preview/${pageId}`, "_blank");
    }, [handleSave, pageId]);

    /* ─── Auto-save every 30s when dirty ──────────────────────── */

    useEffect(() => {
        if (!dirty || !pageId) return;
        const timer = setInterval(() => {
            if (useEditorStore.getState().dirty) {
                const s = useEditorStore.getState();
                const page: PageData = {
                    id: s.pageId,
                    title: s.pageTitle,
                    slug: slugify(s.pageTitle),
                    nodes: s.nodes,
                    published: false,
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString(),
                };
                savePage(page);
                useEditorStore.getState().markClean();
                showToast("Auto-saved", "info");
            }
        }, 30000);
        return () => clearInterval(timer);
    }, [dirty, pageId, showToast]);

    /* ─── Unsaved changes warning ─────────────────────────────── */

    useEffect(() => {
        const handler = (e: BeforeUnloadEvent) => {
            if (useEditorStore.getState().dirty) {
                e.preventDefault();
            }
        };
        window.addEventListener("beforeunload", handler);
        return () => window.removeEventListener("beforeunload", handler);
    }, []);

    /* ─── Keyboard shortcuts ──────────────────────────────────── */

    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            const isMod = e.metaKey || e.ctrlKey;
            const tag = (e.target as HTMLElement)?.tagName?.toLowerCase();
            const isInput = tag === "input" || tag === "textarea" || tag === "select";

            // Ctrl/Cmd+S → Save
            if (isMod && e.key === "s") {
                e.preventDefault();
                handleSave();
                return;
            }

            // Ctrl/Cmd+Z → Undo
            if (isMod && e.key === "z" && !e.shiftKey) {
                // Allow undo in text fields (browser native), only handle when not in input
                if (!isInput) {
                    e.preventDefault();
                    undo();
                }
                return;
            }

            // Ctrl/Cmd+Shift+Z or Ctrl+Y → Redo
            if ((isMod && e.key === "z" && e.shiftKey) || (isMod && e.key === "y")) {
                if (!isInput) {
                    e.preventDefault();
                    redo();
                }
                return;
            }

            // Don't process remaining shortcuts when typing in inputs
            if (isInput) return;

            // Ctrl/Cmd+D → Duplicate selected
            if (isMod && e.key === "d") {
                e.preventDefault();
                if (selectedNodeId) duplicateNode(selectedNodeId);
                return;
            }

            // Delete/Backspace → Remove selected
            if (e.key === "Delete" || e.key === "Backspace") {
                e.preventDefault();
                if (selectedNodeId) removeNode(selectedNodeId);
                return;
            }

            // Escape → Deselect
            if (e.key === "Escape") {
                selectNode(null);
                return;
            }
        };

        window.addEventListener("keydown", handler);
        return () => window.removeEventListener("keydown", handler);
    }, [handleSave, undo, redo, selectedNodeId, removeNode, duplicateNode, selectNode]);

    /* ─── DnD handlers ────────────────────────────────────────── */

    const handleDragStart = useCallback((event: DragStartEvent) => {
        const { active } = event;
        const id = String(active.id);
        setActiveId(id);

        if (active.data?.current?.type === "palette") {
            setActiveType(active.data.current.componentType);
        } else {
            setActiveType(null);
        }
    }, []);

    const handleDragEnd = useCallback(
        (event: DragEndEvent) => {
            const { active, over } = event;
            setActiveId(null);
            setActiveType(null);

            if (!over) return;

            const isPaletteDrag = active.data?.current?.type === "palette";

            if (isPaletteDrag) {
                const componentType = active.data.current?.componentType;
                if (!componentType) return;

                const overId = String(over.id);
                let dropIndex = nodes.length;

                if (overId !== "canvas-drop-zone") {
                    const overIndex = nodes.findIndex((n) => n.id === overId);
                    if (overIndex >= 0) dropIndex = overIndex;
                }

                addNode(componentType, dropIndex);
            } else {
                const activeIndex = nodes.findIndex((n) => n.id === String(active.id));
                const overIndex = nodes.findIndex((n) => n.id === String(over.id));

                if (activeIndex >= 0 && overIndex >= 0 && activeIndex !== overIndex) {
                    moveNode(activeIndex, overIndex);
                }
            }
        },
        [nodes, addNode, moveNode]
    );

    /* ─── Drag overlay ────────────────────────────────────────── */

    const dragOverlayContent = activeType
        ? (() => {
            const entry = getComponentEntry(activeType);
            if (!entry) return null;
            return (
                <div className="drag-overlay-item">
                    <span className="drag-overlay-icon">{entry.icon}</span>
                    <span>{entry.label}</span>
                </div>
            );
        })()
        : null;

    return (
        <DndContext
            sensors={sensors}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
        >
            <div className="editor-shell">
                <Toolbar onSave={handleSave} onPreview={handlePreview} />
                <div className="editor-body">
                    <ComponentPalette />
                    <Canvas />
                    <PropsPanel />
                </div>
            </div>
            <DragOverlay>
                {activeId && dragOverlayContent}
            </DragOverlay>
        </DndContext>
    );
}

export default function EditorShell() {
    return (
        <ToastProvider>
            <EditorInner />
        </ToastProvider>
    );
}
