"use client";

import ButtonBlock from "./ButtonBlock";

interface HeroProps {
    title?: string;
    subtitle?: string;
    backgroundImage?: string;
    backgroundColor?: string;
    ctaLabel?: string;
    ctaUrl?: string;
    align?: string;
    minHeight?: number;
}

export default function Hero({
    title = "Build Something Amazing",
    subtitle = "Create beautiful pages with our drag-and-drop builder. No coding required.",
    backgroundImage = "",
    backgroundColor = "#0f172a",
    ctaLabel = "Get Started",
    ctaUrl = "#",
    align = "center",
    minHeight = 400,
}: HeroProps) {
    return (
        <div
            style={{
                position: "relative",
                minHeight: `${minHeight}px`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: backgroundImage
                    ? `linear-gradient(135deg, rgba(15,23,42,0.8), rgba(30,41,59,0.7)), url(${backgroundImage}) center/cover no-repeat`
                    : `linear-gradient(135deg, ${backgroundColor}, ${backgroundColor}dd)`,
                padding: "3rem 2rem",
                fontFamily: "'Sora', sans-serif",
                textAlign: align as React.CSSProperties["textAlign"],
            }}
        >
            <div style={{ maxWidth: "800px", width: "100%", position: "relative", zIndex: 1 }}>
                <h1
                    style={{
                        margin: "0 0 1rem",
                        fontSize: "clamp(2rem, 5vw, 3.5rem)",
                        fontWeight: 800,
                        color: "#fff",
                        lineHeight: 1.2,
                        letterSpacing: "-0.02em",
                    }}
                >
                    {title}
                </h1>
                <p
                    style={{
                        margin: "0 0 2rem",
                        fontSize: "clamp(1rem, 2vw, 1.25rem)",
                        color: "rgba(255,255,255,0.8)",
                        lineHeight: 1.6,
                        maxWidth: "600px",
                        marginLeft: align === "center" ? "auto" : undefined,
                        marginRight: align === "center" ? "auto" : undefined,
                    }}
                >
                    {subtitle}
                </p>
                <ButtonBlock label={ctaLabel} url={ctaUrl} variant="primary" align={align} />
            </div>
        </div>
    );
}
