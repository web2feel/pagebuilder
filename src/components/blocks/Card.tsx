"use client";

import ButtonBlock from "./ButtonBlock";

interface CardProps {
    title?: string;
    description?: string;
    imageUrl?: string;
    buttonLabel?: string;
    buttonUrl?: string;
}

export default function Card({
    title = "Card Title",
    description = "A brief description of this card. Edit properties in the sidebar.",
    imageUrl = "",
    buttonLabel = "Learn More",
    buttonUrl = "#",
}: CardProps) {
    return (
        <div style={{ padding: "0.5rem 1rem" }}>
            <div
                style={{
                    borderRadius: "12px",
                    overflow: "hidden",
                    background: "#fff",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.1), 0 4px 12px rgba(0,0,0,0.05)",
                    border: "1px solid #e2e8f0",
                    fontFamily: "'Sora', sans-serif",
                }}
            >
                {imageUrl && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                        src={imageUrl}
                        alt={title}
                        style={{
                            width: "100%",
                            height: "200px",
                            objectFit: "cover",
                        }}
                    />
                )}
                {!imageUrl && (
                    <div
                        style={{
                            width: "100%",
                            height: "160px",
                            background: "linear-gradient(135deg, #e0e7ff, #c7d2fe)",
                        }}
                    />
                )}
                <div style={{ padding: "1.25rem" }}>
                    <h3
                        style={{
                            margin: "0 0 0.5rem",
                            fontSize: "1.25rem",
                            fontWeight: 700,
                            color: "#1e293b",
                        }}
                    >
                        {title}
                    </h3>
                    <p
                        style={{
                            margin: "0 0 0.5rem",
                            fontSize: "0.875rem",
                            color: "#64748b",
                            lineHeight: 1.5,
                        }}
                    >
                        {description}
                    </p>
                    <ButtonBlock label={buttonLabel} url={buttonUrl} variant="primary" />
                </div>
            </div>
        </div>
    );
}
