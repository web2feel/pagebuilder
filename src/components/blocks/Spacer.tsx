"use client";

interface SpacerProps {
    height?: number;
}

export default function Spacer({ height = 40 }: SpacerProps) {
    return (
        <div
            style={{
                height: `${height}px`,
                width: "100%",
                position: "relative",
            }}
        >
            {/* Visual indicator for the editor */}
            <div
                style={{
                    position: "absolute",
                    top: "50%",
                    left: "1rem",
                    right: "1rem",
                    height: "1px",
                    borderTop: "1px dashed #cbd5e1",
                    transform: "translateY(-50%)",
                }}
            />
            <span
                style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    fontSize: "0.7rem",
                    color: "#94a3b8",
                    background: "#fff",
                    padding: "0 0.5rem",
                    fontFamily: "'Sora', sans-serif",
                }}
            >
                {height}px
            </span>
        </div>
    );
}
