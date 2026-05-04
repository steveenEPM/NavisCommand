import type Vessel from "../data/vecel"
import type { ComponentType } from "react";
import { Icon_Anchor, Icon_Directions_Boat, Icon_Navigation, Icon_Settings } from "../components/icon";
import { theme } from "../styles/color";

export default function Contianer1({ data }: {
    data: Vessel[]
}) {

    const navigating: number = data.filter(e => e.status === "navigating").length;
    const in_port: number = data.filter(e => e.status === "in_port").length;
    const maintenance: number = data.filter(e => e.status === "maintenance").length;
    const anchored: number = data.filter(e => e.status === "anchored").length;

    return (
        <>
            <Component numbers={navigating} Icon={Icon_Navigation} value="navigating" />
            <Component numbers={in_port} Icon={Icon_Anchor} value="in_port" />
            <Component numbers={maintenance} Icon={Icon_Settings} value="maintenance" />
            <Component numbers={anchored} Icon={Icon_Directions_Boat} value="anchored" />
        </>
    )
}



const status: Record<string, { title: any; color: string, bacground: string, divIcon: string, delay: string }> = {
    navigating: {
        title: "en navegación",
        color: "#219A82",
        bacground: "#E8F4F1",
        divIcon: "#BADFD7",
        delay: "0"
    },
    in_port: {
        title: "En Puerto",
        color: "#2A9FDA",
        bacground: "#E5F3F8",
        divIcon: "#C2E3F2",
        delay: "0.2s"
    },
    maintenance: {
        title: "Mantenimiento",
        color: "#F4C32F",
        bacground: "#FBF7E9",
        divIcon: "#FAECC1",
        delay: "0.5s"
    },
    anchored: {
        title: "Anclados",
        color: "#E99139",
        bacground: "#FAF2E8",
        divIcon: "#F6DEC4",
        delay: "0.8s"
    }
}

const { foreground } = theme.sidebar

export const Component = ({ numbers, Icon, value }: {
    numbers: number
    Icon: ComponentType<{ size: number, color: string }>,
    value: keyof typeof status
}) => {

    const { title, color, bacground, divIcon, delay } = status[value]

    return (
        <div
            className="fadeInup"
            style={{
                backgroundColor: bacground, display: "flex", flexDirection: "row", justifyContent: "space-between", padding: "12px 18px",
                borderRadius: 8, flex: 1,animationDelay:delay
            }}
        >
            <div style={{ display: "flex", flexDirection: "column", gap: 4, justifyContent: "space-between" }}>
                <h3 style={{ textTransform: "uppercase", fontSize: 14, color: foreground }}>{title}</h3>
                <span style={{ fontSize: 30, fontWeight: "800", color: foreground }}>{numbers}</span>
                <span style={{ color: foreground }}>{`${numbers} Embarcaciones`}</span>
            </div>
            <div style={{ backgroundColor: divIcon, display: "flex", justifyContent: "center", alignItems: "center", width: 40, height: 40, borderRadius: 8 }}>
                <Icon size={26} color={color} />
            </div>
        </div>
    )

}