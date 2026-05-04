import type { ComponentType } from "react";

import type Vessel from "../data/vecel"
import { Icon_Anchor, Icon_Directions_Boat, Icon_Navigation, Icon_Scanner, Icon_Settings, Icon_Water } from "../components/icon";

export default function Container4({ data }: {
    data: Vessel[]
}) {
    return (
        <>

            <div style={{ display: "inline-flex", justifyContent: "space-between", width: "100%", marginBottom: 8 }}>
                <h2 style={{ fontSize: 18 }}>Estado de Embarcaciones</h2>
                <strong style={{ color: "#67777E" }}>{`${data.length} barcos`}</strong>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10,height:300,overflowY:"scroll" }}>
                {
                    data.map((key, index) => (
                        <div key={index}>
                            <Container data={key} />
                        </div>
                    ))
                }
            </div>
        </>
    )
}

const keyStatus: Record<string, { state: string, divIcon: string, color: string, Icon: ComponentType<{ size: number, color: string }>, }> = {
    navigating: {
        state: "Navegando",
        color: "#219A82",
        Icon: Icon_Navigation,
        divIcon: "#e5fff9"
    },
    in_port: {
        state: "En Puerto",
        color: "#2A9FDA",
        divIcon: "#e8f7fd",
        Icon: Icon_Anchor
    },
    maintenance: {
        state: "Mantenimiento",
        color: "#F4C32F",
        divIcon: "#fbf3da",
        Icon: Icon_Settings
    },
    anchored: {
        state: "Anclados",
        color: "#E99139",
        divIcon: "#fdf3e8",
        Icon: Icon_Directions_Boat
    }

}

const Container = ({ data }: { data: Vessel }) => {

    let { status, name, water_level, fuel_level, current_route } = data

    let { Icon, color, divIcon, state } = keyStatus[status]

    return (
        <div style={{ display: "flex", flexDirection: "row", justifyContent: "space-between",padding:"12px 12px" }}>
            <div style={{ display: "flex", flexDirection: "row", gap: 8 }}>
                <div style={{ backgroundColor: "#E0EFEB", width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 10 }}>
                    <Icon_Directions_Boat color={"#109379"} size={26} />
                </div>
                <div style={{ display: "flex", flexDirection: "column" }}>
                    {/**Fila 1 */}
                    <div style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                        <h3 style={{ fontSize: 16 }}>{name}</h3>
                        <div style={{ backgroundColor: divIcon, padding: "2px 8px", display: "inline-flex", alignItems: "center", gap: 4 }}>
                            <Icon color={color} size={12} />
                            <span style={{ fontWeight: "600", color, fontSize: 12 }}>{state}</span>
                        </div>
                    </div>
                    {/**Fila 2 */}
                    <div style={{ display: "inline-flex" ,gap:8}}>
                        <div style={{ display: "inline-flex", alignItems: "center" }}>
                            <Icon_Water size={12} color="#269DD9" />
                            <span>{`${water_level} %`}</span>
                        </div>
                        <div style={{ display: "inline-flex", alignItems: "center" }}>
                            <Icon_Scanner size={12} color="#109379" />
                            <span>{`${fuel_level} %`}</span>
                        </div>
                    </div>
                </div>
            </div>
            <span style={{fontWeight:"500",color:"#67777E"}}>{current_route}</span>
        </div>
    )
}