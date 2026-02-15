"use client";

interface DividerProps {
    color?: string;
    thickness?: number;
    style?: string;
}

export default function Divider({
    color = "#e2e8f0",
    thickness = 1,
    style = "solid",
}: DividerProps) {
    return (
        <div style={{ padding: "0.5rem 1rem" }}>
            <hr
                style={{
                    border: "none",
                    borderTop: `${thickness}px ${style} ${color}`,
                    margin: 0,
                }}
            />
        </div>
    );
}
