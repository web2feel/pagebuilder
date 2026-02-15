"use client";

import { useEditorStore } from "@/lib/store";
import {
    Undo2,
    Redo2,
    Smartphone,
    Tablet,
    Monitor,
    Eye,
    Save,
    ArrowLeft,
} from "lucide-react";
import Link from "next/link";
import type { Viewport } from "@/lib/types";

interface ToolbarProps {
    onSave: () => void;
    onPreview: () => void;
}

export default function Toolbar({ onSave, onPreview }: ToolbarProps) {
    const viewport = useEditorStore((s) => s.viewport);
    const setViewport = useEditorStore((s) => s.setViewport);
    const pageTitle = useEditorStore((s) => s.pageTitle);
    const setPageTitle = useEditorStore((s) => s.setPageTitle);
    const undo = useEditorStore((s) => s.undo);
    const redo = useEditorStore((s) => s.redo);
    const past = useEditorStore((s) => s.past);
    const future = useEditorStore((s) => s.future);
    const dirty = useEditorStore((s) => s.dirty);

    const viewports: { key: Viewport; icon: React.ReactNode; label: string }[] = [
        { key: "mobile", icon: <Smartphone size={16} />, label: "Mobile (375px)" },
        { key: "tablet", icon: <Tablet size={16} />, label: "Tablet (768px)" },
        { key: "desktop", icon: <Monitor size={16} />, label: "Desktop (1280px)" },
    ];

    return (
        <div className="toolbar">
            <div className="toolbar-left">
                <Link href="/" className="toolbar-back" title="Back to pages">
                    <ArrowLeft size={18} />
                </Link>
                <input
                    type="text"
                    className="toolbar-title-input"
                    value={pageTitle}
                    onChange={(e) => setPageTitle(e.target.value)}
                    placeholder="Page title..."
                />
            </div>

            <div className="toolbar-center">
                <div className="toolbar-group">
                    <button
                        className="toolbar-btn"
                        onClick={undo}
                        disabled={past.length === 0}
                        title="Undo (⌘Z)"
                    >
                        <Undo2 size={16} />
                    </button>
                    <button
                        className="toolbar-btn"
                        onClick={redo}
                        disabled={future.length === 0}
                        title="Redo (⌘⇧Z)"
                    >
                        <Redo2 size={16} />
                    </button>
                </div>

                <div className="toolbar-divider" />

                <div className="toolbar-group viewport-group">
                    {viewports.map((vp) => (
                        <button
                            key={vp.key}
                            className={`toolbar-btn ${viewport === vp.key ? "toolbar-btn--active" : ""}`}
                            onClick={() => setViewport(vp.key)}
                            title={vp.label}
                        >
                            {vp.icon}
                        </button>
                    ))}
                </div>
            </div>

            <div className="toolbar-right">
                <button className="toolbar-btn toolbar-btn--preview" onClick={onPreview}>
                    <Eye size={16} />
                    <span>Preview</span>
                </button>
                <button className="toolbar-btn toolbar-btn--save" onClick={onSave}>
                    <Save size={16} />
                    <span>Save</span>
                    {dirty && <span className="toolbar-dirty-dot" />}
                </button>
            </div>
        </div>
    );
}

