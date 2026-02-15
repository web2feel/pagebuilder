"use client";

import React, { Component, type ReactNode, type ErrorInfo } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";

interface Props {
    children: ReactNode;
    fallbackLabel?: string;
}

interface State {
    hasError: boolean;
    error?: Error;
}

export default class BlockErrorBoundary extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(error: Error): State {
        return { hasError: true, error };
    }

    componentDidCatch(error: Error, info: ErrorInfo) {
        console.error(`[PageBuilder] Block render error:`, error, info.componentStack);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: "8px",
                        padding: "24px 16px",
                        background: "rgba(239, 68, 68, 0.06)",
                        border: "1px dashed rgba(239, 68, 68, 0.3)",
                        borderRadius: "8px",
                        color: "#ef4444",
                        fontSize: "13px",
                        textAlign: "center",
                    }}
                >
                    <AlertTriangle size={20} />
                    <span>
                        {this.props.fallbackLabel
                            ? `Error rendering ${this.props.fallbackLabel}`
                            : "Component failed to render"}
                    </span>
                    <button
                        onClick={() => this.setState({ hasError: false })}
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "4px",
                            padding: "4px 10px",
                            border: "1px solid rgba(239, 68, 68, 0.3)",
                            borderRadius: "6px",
                            background: "transparent",
                            color: "#ef4444",
                            fontSize: "12px",
                            cursor: "pointer",
                        }}
                    >
                        <RefreshCw size={12} />
                        Retry
                    </button>
                </div>
            );
        }

        return this.props.children;
    }
}
