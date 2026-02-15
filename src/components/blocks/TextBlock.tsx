"use client";

interface TextBlockProps {
    content?: string;
    align?: string;
    fontSize?: number;
    color?: string;
}

export default function TextBlock({
    content = "Write your text here. Click to select and edit properties in the sidebar.",
    align = "left",
    fontSize = 16,
    color = "#333",
}: TextBlockProps) {
    return (
        <p
            style={{
                margin: 0,
                padding: "0.5rem 1rem",
                textAlign: align as React.CSSProperties["textAlign"],
                fontSize: `${fontSize}px`,
                color,
                lineHeight: 1.6,
                fontFamily: "'Sora', sans-serif",
            }}
        >
            {content}
        </p>
    );
}
