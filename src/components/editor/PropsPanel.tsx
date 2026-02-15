"use client";

import { useRef, useCallback } from "react";
import { useEditorStore } from "@/lib/store";
import { getComponentEntry } from "@/lib/registry";
import { Settings, MousePointer } from "lucide-react";
import type { PropField } from "@/lib/types";

function FieldRenderer({
    field,
    value,
    onChange,
    onCommit,
}: {
    field: PropField;
    value: unknown;
    onChange: (val: unknown) => void;
    onCommit: () => void;
}) {
    switch (field.type) {
        case "text":
            return (
                <input
                    type="text"
                    className="props-input"
                    value={(value as string) ?? ""}
                    placeholder={field.placeholder}
                    onChange={(e) => onChange(e.target.value)}
                    onBlur={onCommit}
                />
            );
        case "textarea":
            return (
                <textarea
                    className="props-textarea"
                    value={(value as string) ?? ""}
                    placeholder={field.placeholder}
                    rows={3}
                    onChange={(e) => onChange(e.target.value)}
                    onBlur={onCommit}
                />
            );
        case "number":
            return (
                <input
                    type="number"
                    className="props-input"
                    value={(value as number) ?? 0}
                    min={field.min}
                    max={field.max}
                    step={field.step ?? 1}
                    onChange={(e) => onChange(Number(e.target.value))}
                    onBlur={onCommit}
                />
            );
        case "checkbox":
            return (
                <label className="props-toggle">
                    <input
                        type="checkbox"
                        checked={Boolean(value)}
                        onChange={(e) => {
                            onChange(e.target.checked);
                            // Checkboxes commit immediately
                            setTimeout(onCommit, 0);
                        }}
                    />
                    <span className="props-toggle-track">
                        <span className="props-toggle-thumb" />
                    </span>
                </label>
            );
        case "select":
            return (
                <select
                    className="props-select"
                    value={(value as string) ?? ""}
                    onChange={(e) => {
                        onChange(e.target.value);
                        // Selects commit immediately
                        setTimeout(onCommit, 0);
                    }}
                >
                    {field.options?.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                            {opt.label}
                        </option>
                    ))}
                </select>
            );
        case "color":
            return (
                <div className="props-color-wrapper">
                    <input
                        type="color"
                        className="props-color"
                        value={(value as string) ?? "#000000"}
                        onChange={(e) => onChange(e.target.value)}
                        onBlur={onCommit}
                    />
                    <input
                        type="text"
                        className="props-input props-color-text"
                        value={(value as string) ?? "#000000"}
                        onChange={(e) => onChange(e.target.value)}
                        onBlur={onCommit}
                    />
                </div>
            );
        case "image":
            return (
                <div className="props-image-wrapper">
                    <input
                        type="text"
                        className="props-input"
                        value={(value as string) ?? ""}
                        placeholder={field.placeholder || "Image URL..."}
                        onChange={(e) => onChange(e.target.value)}
                        onBlur={onCommit}
                    />
                    {value && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                            src={value as string}
                            alt="Preview"
                            className="props-image-preview"
                        />
                    )}
                </div>
            );
        default:
            return null;
    }
}

export default function PropsPanel() {
    const selectedNodeId = useEditorStore((s) => s.selectedNodeId);
    const nodes = useEditorStore((s) => s.nodes);
    const updateNodePropsQuiet = useEditorStore((s) => s.updateNodePropsQuiet);
    const updateNodeProps = useEditorStore((s) => s.updateNodeProps);

    // Track if we have uncommitted changes
    const hasUncommitted = useRef(false);

    const selectedNode = nodes.find((n) => n.id === selectedNodeId);
    const entry = selectedNode ? getComponentEntry(selectedNode.type) : null;

    const handleChange = useCallback(
        (fieldName: string, val: unknown) => {
            if (!selectedNode) return;
            // Live update without pushing to undo history
            updateNodePropsQuiet(selectedNode.id, { [fieldName]: val });
            hasUncommitted.current = true;
        },
        [selectedNode, updateNodePropsQuiet],
    );

    const handleCommit = useCallback(() => {
        if (!selectedNode || !hasUncommitted.current) return;
        // Push current state to undo history (one entry for the whole edit)
        updateNodeProps(selectedNode.id, {});
        hasUncommitted.current = false;
    }, [selectedNode, updateNodeProps]);

    if (!selectedNode || !entry) {
        return (
            <aside className="props-panel">
                <div className="props-panel-header">
                    <Settings size={16} />
                    <h2 className="props-panel-title">Properties</h2>
                </div>
                <div className="props-empty">
                    <MousePointer size={32} strokeWidth={1} />
                    <p>Select a component on the canvas to edit its properties</p>
                </div>
            </aside>
        );
    }

    return (
        <aside className="props-panel">
            <div className="props-panel-header">
                <span className="props-panel-icon">{entry.icon}</span>
                <h2 className="props-panel-title">{entry.label}</h2>
            </div>
            <div className="props-fields">
                {entry.propSchema.map((field) => (
                    <div key={field.name} className="props-field">
                        <label className="props-label">{field.label}</label>
                        <FieldRenderer
                            field={field}
                            value={selectedNode.props[field.name]}
                            onChange={(val) => handleChange(field.name, val)}
                            onCommit={handleCommit}
                        />
                    </div>
                ))}
            </div>
        </aside>
    );
}
