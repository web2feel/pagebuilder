"use client";

import {
    SortableContext,
    verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useDroppable } from "@dnd-kit/core";
import { useEditorStore } from "@/lib/store";
import NodeWrapper from "./NodeWrapper";
import { Layers } from "lucide-react";

const VIEWPORT_WIDTHS = {
    mobile: 375,
    tablet: 768,
    desktop: 1280,
};

export default function Canvas() {
    const nodes = useEditorStore((s) => s.nodes);
    const viewport = useEditorStore((s) => s.viewport);
    const selectNode = useEditorStore((s) => s.selectNode);

    const { setNodeRef, isOver } = useDroppable({
        id: "canvas-drop-zone",
    });

    const width = VIEWPORT_WIDTHS[viewport];

    return (
        <div className="canvas-area" onClick={() => selectNode(null)}>
            <div
                className="canvas-viewport"
                style={{
                    width: viewport === "desktop" ? "100%" : `${width}px`,
                    maxWidth: "100%",
                }}
            >
                <div
                    ref={setNodeRef}
                    className={`canvas-content ${isOver ? "canvas-content--over" : ""}`}
                >
                    {nodes.length === 0 ? (
                        <div className="canvas-empty">
                            <div className="canvas-empty-icon">
                                <Layers size={48} strokeWidth={1} />
                            </div>
                            <h3 className="canvas-empty-title">Start building your page</h3>
                            <p className="canvas-empty-text">
                                Drag components from the left panel and drop them here
                            </p>
                        </div>
                    ) : (
                        <SortableContext
                            items={nodes.map((n) => n.id)}
                            strategy={verticalListSortingStrategy}
                        >
                            {nodes.map((node) => (
                                <NodeWrapper
                                    key={node.id}
                                    id={node.id}
                                    type={node.type}
                                    props={node.props}
                                />
                            ))}
                        </SortableContext>
                    )}
                </div>
            </div>
        </div>
    );
}
