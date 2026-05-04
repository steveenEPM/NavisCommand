import type { ComponentType } from "react";

export const H2Icon = ({ title, Icon }: { title: string, Icon: ComponentType<{ size: number, color: string }> }) => (
    <div style={{ display: "inline-flex", gap: 4, alignItems: "center" }}>
        <Icon size={26} color="#109379" />
        <h2>{title}</h2>
    </div>
)

