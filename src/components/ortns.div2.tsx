import type { ComponentType } from "react";

export const DivCpt = ({ Icon, title }: {
    title: string,
    Icon: ComponentType<{ size: number, color: string }>
}) => (
    <div style={{display:"inline-flex",alignItems:"center",gap:8}}>
        <Icon size={18} color="#141B1F" />
        <span>{title}</span>
    </div>
)