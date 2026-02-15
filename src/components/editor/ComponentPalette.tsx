"use client";

import { useDraggable } from "@dnd-kit/core";
import { getComponentsByCategory } from "@/lib/registry";
import { Search } from "lucide-react";
import { useState } from "react";

function DraggablePaletteItem({
    componentKey,
    label,
    icon,
}: {
    componentKey: string;
    label: string;
    icon: React.ReactNode;
}) {
    const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
        id: `palette-${componentKey}`,
        data: { type: "palette", componentType: componentKey },
    });

    return (
        <div
            ref={setNodeRef}
            {...listeners}
            {...attributes}
            className="palette-item"
            style={{
                opacity: isDragging ? 0.5 : 1,
                cursor: isDragging ? "grabbing" : "grab",
            }}
        >
            <span className="palette-item-icon">{icon}</span>
            <span className="palette-item-label">{label}</span>
        </div>
    );
}

export default function ComponentPalette() {
    const [search, setSearch] = useState("");
    const grouped = getComponentsByCategory();

    const categoryOrder = ["Content", "Layout", "Media", "Form"];

    return (
        <aside className="palette">
            <div className="palette-header">
                <h2 className="palette-title">Components</h2>
            </div>
            <div className="palette-search">
                <Search size={14} className="palette-search-icon" />
                <input
                    type="text"
                    placeholder="Search components..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="palette-search-input"
                />
            </div>
            <div className="palette-list">
                {categoryOrder.map((category) => {
                    const items = grouped[category];
                    if (!items) return null;

                    const filtered = items.filter((item) =>
                        item.entry.label.toLowerCase().includes(search.toLowerCase())
                    );
                    if (filtered.length === 0) return null;

                    return (
                        <div key={category} className="palette-category">
                            <div className="palette-category-label">{category}</div>
                            <div className="palette-category-grid">
                                {filtered.map(({ key, entry }) => (
                                    <DraggablePaletteItem
                                        key={key}
                                        componentKey={key}
                                        label={entry.label}
                                        icon={entry.icon}
                                    />
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>
        </aside>
    );
}
