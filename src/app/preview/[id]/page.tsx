"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { getPage } from "@/lib/storage";
import { getComponentEntry } from "@/lib/registry";
import type { PageData } from "@/lib/types";
import { ArrowLeft, Pencil } from "lucide-react";

export default function PreviewPage() {
    const params = useParams();
    const id = params.id as string;
    const [page, setPage] = useState<PageData | null>(null);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const data = getPage(id);
        setPage(data);
    }, [id]);

    if (!mounted || !page) {
        return (
            <div className="dashboard" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh" }}>
                <p style={{ color: "var(--editor-text-muted)" }}>Loading preview...</p>
            </div>
        );
    }

    return (
        <div className="preview-page">
            <div className="preview-topbar">
                <div className="preview-topbar-left">
                    <Link href="/" className="toolbar-back" title="Back to pages">
                        <ArrowLeft size={18} />
                    </Link>
                    <span className="preview-topbar-label">Preview</span>
                    <span className="preview-topbar-title">{page.title}</span>
                </div>
                <Link href={`/editor/${page.id}`} className="toolbar-btn toolbar-btn--preview">
                    <Pencil size={14} />
                    <span>Edit</span>
                </Link>
            </div>
            <div className="preview-content">
                {page.nodes.map((node) => {
                    const entry = getComponentEntry(node.type);
                    if (!entry) return null;
                    const Component = entry.render;
                    return <Component key={node.id} {...node.props} />;
                })}
                {page.nodes.length === 0 && (
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "calc(100vh - 48px)", color: "#94a3b8" }}>
                        <p>This page has no components yet</p>
                    </div>
                )}
            </div>
        </div>
    );
}
