"use client";

interface HeadingProps {
    text?: string;
    level?: string;
    align?: string;
    color?: string;
}

export default function Heading({
    text = "Heading",
    level = "h2",
    align = "left",
    color = "#1a1a2e",
}: HeadingProps) {
    const Tag = level as keyof Pick<
        JSX.IntrinsicElements,
        "h1" | "h2" | "h3" | "h4" | "h5" | "h6"
    >;

    const sizes: Record<string, string> = {
        h1: "2.5rem",
        h2: "2rem",
        h3: "1.75rem",
        h4: "1.5rem",
        h5: "1.25rem",
        h6: "1rem",
    };

    return (
        <Tag
            style={{
                margin: 0,
                padding: "0.5rem 1rem",
                textAlign: align as React.CSSProperties["textAlign"],
                color,
                fontSize: sizes[level] || "2rem",
                fontWeight: 700,
                lineHeight: 1.3,
                fontFamily: "'Sora', sans-serif",
            }}
        >
            {text}
        </Tag>
    );
}
