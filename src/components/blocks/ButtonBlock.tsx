"use client";

interface ButtonBlockProps {
    label?: string;
    url?: string;
    variant?: string;
    fullWidth?: boolean;
    align?: string;
}

export default function ButtonBlock({
    label = "Click Me",
    url = "#",
    variant = "primary",
    fullWidth = false,
    align = "left",
}: ButtonBlockProps) {
    const variants: Record<string, React.CSSProperties> = {
        primary: {
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            color: "#fff",
            border: "none",
        },
        secondary: {
            background: "linear-gradient(135deg, #1e293b, #334155)",
            color: "#fff",
            border: "none",
        },
        outline: {
            background: "transparent",
            color: "#6366f1",
            border: "2px solid #6366f1",
        },
        ghost: {
            background: "transparent",
            color: "#6366f1",
            border: "none",
        },
    };

    return (
        <div
            style={{
                padding: "0.5rem 1rem",
                textAlign: align as React.CSSProperties["textAlign"],
            }}
        >
            <a
                href={url}
                onClick={(e) => e.preventDefault()}
                style={{
                    display: fullWidth ? "block" : "inline-block",
                    padding: "0.75rem 2rem",
                    borderRadius: "8px",
                    fontSize: "1rem",
                    fontWeight: 600,
                    fontFamily: "'Sora', sans-serif",
                    textDecoration: "none",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    textAlign: "center",
                    ...variants[variant],
                }}
            >
                {label}
            </a>
        </div>
    );
}
