"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Trash2, Copy } from "lucide-react";
import { useEditorStore } from "@/lib/store";
import { getComponentEntry } from "@/lib/registry";
import BlockErrorBoundary from "./BlockErrorBoundary";

interface NodeWrapperProps {
    id: string;
    type: string;
    props: Record<string, unknown>;
}

export default function NodeWrapper({ id, type, props: nodeProps }: NodeWrapperProps) {
    const selectedNodeId = useEditorStore((s) => s.selectedNodeId);
    const selectNode = useEditorStore((s) => s.selectNode);
    const removeNode = useEditorStore((s) => s.removeNode);
    const duplicateNode = useEditorStore((s) => s.duplicateNode);

    const isSelected = selectedNodeId === id;

    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id });

    const style: React.CSSProperties = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.4 : 1,
        zIndex: isDragging ? 100 : undefined,
    };

    const entry = getComponentEntry(type);
    if (!entry) return null;

    const Component = entry.render;

    return (
        <div
            ref={setNodeRef}
            style={style}
            className={`node-wrapper ${isSelected ? "node-wrapper--selected" : ""}`}
            onClick={(e) => {
                e.stopPropagation();
                selectNode(id);
            }}
        >
            {/* Component label */}
            <div className={`node-label ${isSelected ? "node-label--visible" : ""}`}>
                {entry.label}
            </div>

            {/* Action buttons */}
            <div className={`node-actions ${isSelected ? "node-actions--visible" : ""}`}>
                <button
                    className="node-action-btn"
                    {...attributes}
                    {...listeners}
                    title="Drag to reorder"
                >
                    <GripVertical size={14} />
                </button>
                <button
                    className="node-action-btn"
                    onClick={(e) => {
                        e.stopPropagation();
                        duplicateNode(id);
                    }}
                    title="Duplicate"
                >
                    <Copy size={14} />
                </button>
                <button
                    className="node-action-btn node-action-btn--danger"
                    onClick={(e) => {
                        e.stopPropagation();
                        removeNode(id);
                    }}
                    title="Delete"
                >
                    <Trash2 size={14} />
                </button>
            </div>

            {/* Rendered component */}
            <div className="node-content" style={{ pointerEvents: "none" }}>
                <BlockErrorBoundary fallbackLabel={entry.label}>
                    <Component {...nodeProps} />
                </BlockErrorBoundary>
            </div>
        </div>
    );
}
