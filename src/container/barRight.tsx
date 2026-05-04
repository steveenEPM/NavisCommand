import { useState, type ComponentType } from "react"
import { useNavigate } from "react-router-dom"
import { useLocation } from 'react-router-dom';

import IconAncla from "../assets/iconsAncla.png"
import { Icon_Anchor, Icon_Dashboard, Icon_Group, Icon_Logout, Icon_Navigation, Icon_Settings } from "../components/icon"

export default function BarRight() {


    const navigate = useNavigate()

    const location = useLocation();

    // location.pathname nos da algo como "/dashboard" o "/productos"
    const { pathname } = location



    return (
        <div className="bar_right">

            <div className="container container1" style={{
                display: "inline-flex", gap: 10, alignItems: "center", padding: "14px 16px",
            }}>
                <img src={IconAncla} alt={IconAncla} width={40} height={40} style={{
                    borderRadius: 7
                }} />
                <div>
                    <h1 style={{ fontSize: 16 }}>NavCommand</h1>
                    <span style={{ fontSize: 13 }}>Operaciones martinas</span>
                </div>
            </div>

            <div style={{ width: "100%", height: "1px", backgroundColor: "rgba(0,0,0,.2)", marginBlock: "6px" }} />

            <div className="container container2" style={{
                display: "flex", flexDirection: "column", gap: 10, marginBottom: 20, flex: 1
            }}>
                <ItemDiv title="dashboard" Icon={Icon_Dashboard} active={pathname === "/"} onClick={() => navigate("/")} />
                <ItemDiv title="mantenimiento" Icon={Icon_Settings} active={pathname === "/maintenance"} onClick={() => navigate("/maintenance")} />
                <ItemDiv title="rutas" Icon={Icon_Navigation} active={pathname === "/routes"} onClick={() => navigate("/routes")} />
                <ItemDiv title="operaciones" Icon={Icon_Group}  active={pathname === "/operations"}  onClick={() => navigate("/operations")}/>
            </div>
            <div className="container container3" style={{ marginBottom: 30, width: "90%", display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 6, backgroundColor: "#d3f3ef", padding: "12px 17px" }}>
                    <div style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                        <Icon_Anchor color="#109379" size={24} />
                        <h2 style={{ color: "#109379", fontSize: 16 }}>Pro Naval</h2>
                    </div>
                    <span className="mutedFored">Actualiza a Pro para acceder a predicciones meteorológicas avanzadas y análisis de IA.</span>
                    <button style={{ backgroundColor: "#109379", color: "#ffffff" }}>Actualizar plan</button>
                </div>

                <ItemDiv title="cerrar sesión" Icon={Icon_Logout} active={false} onClick={() => navigate("/")} />
            </div>

        </div>
    )

}

const ItemDiv = ({ title, Icon, active, onClick }: {
    title: string,
    Icon: ComponentType<{ size: number, color: string }>
    onClick: () => void,
    active: boolean
}) => {

    const [isEnter, setIsEnter] = useState<boolean>(false)

    const onMouseEnter = () => setIsEnter(true)
    const onMouseLeave = () => setIsEnter(false)

    return (
        <button
            className={`item_nav ${active ? "active" : ""}`}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            style={{ display: "inline-flex", alignItems: "center", gap: 8, height: 38 }}
            onClick={onClick}
        >
            <div style={{ width: 30, height: "100%" }}>
                <Icon size={isEnter ? 22 : 20} color={active ? "#FFFFFF" : colorIcon(isEnter)} />
            </div>

            <span className="mutedFored" style={{ textTransform: "capitalize", fontWeight: "600", fontSize: 13 }}>{title}</span>
        </button>
    )
}

const colorIcon = (condition: boolean): string => {

    if (condition) {
        return "#109379"
    }

    return "#67777E"
}