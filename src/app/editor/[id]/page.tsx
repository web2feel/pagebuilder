"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useEditorStore } from "@/lib/store";
import { getPage } from "@/lib/storage";
import EditorShell from "@/components/editor/EditorShell";

export default function EditorPage() {
    const params = useParams();
    const id = params.id as string;
    const [ready, setReady] = useState(false);

    const loadPage = useEditorStore((s) => s.loadPage);
    const resetEditor = useEditorStore((s) => s.resetEditor);

    useEffect(() => {
        const existing = getPage(id);
        if (existing) {
            loadPage(existing);
        } else {
            resetEditor();
            useEditorStore.setState({
                pageId: id,
                pageTitle: "Untitled Page",
            });
        }
        setReady(true);
    }, [id, loadPage, resetEditor]);

    if (!ready) return null;

    return <EditorShell />;
}
