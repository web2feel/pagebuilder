"use client";

interface ImageBlockProps {
    src?: string;
    alt?: string;
    objectFit?: string;
    borderRadius?: number;
    maxHeight?: number;
}

export default function ImageBlock({
    src = "",
    alt = "Image",
    objectFit = "cover",
    borderRadius = 8,
    maxHeight = 400,
}: ImageBlockProps) {
    if (!src) {
        return (
            <div
                style={{
                    padding: "0.5rem 1rem",
                }}
            >
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        height: "200px",
                        borderRadius: `${borderRadius}px`,
                        background: "linear-gradient(135deg, #e2e8f0, #cbd5e1)",
                        color: "#64748b",
                        fontSize: "0.875rem",
                        fontFamily: "'Sora', sans-serif",
                    }}
                >
                    Add an image URL in the properties panel →
                </div>
            </div>
        );
    }

    return (
        <div style={{ padding: "0.5rem 1rem" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
                src={src}
                alt={alt}
                style={{
                    width: "100%",
                    maxHeight: `${maxHeight}px`,
                    objectFit: objectFit as React.CSSProperties["objectFit"],
                    borderRadius: `${borderRadius}px`,
                    display: "block",
                }}
            />
        </div>
    );
}
