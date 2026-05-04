import { Icon_Notifications, Icon_Search } from "../components/icon"
import PerfilImg from "../assets/perfil.jpg"
import { useState } from "react"

export default function BarTop({ title, content }: {
    title: string
    content: string
}) {



    const [focus, setFocus] = useState<boolean>(false)

    return (
        <div className="barTop">
            <div className="container" id="container1" style={{ display: "flex", flexDirection: "column", gap: 4, alignItems: "flex-start" }}>
                <h2>{title}</h2>
                <span className="mutedFored">{content}</span>
            </div>
            <div className="container" id="container2">
                <div className={`search_container ${focus ? "active" : ""}`}>
                    <Icon_Search size={20} color="#67777E" />
                    <input type="text" name="" id="" placeholder="buscar..." onFocus={() => setFocus(true)} onBlur={() => setFocus(false)} />
                </div>
                <a className="container_notification">
                    <Icon_Notifications size={22} color="#67777E" />
                    <div className="push" />
                </a>
                <div style={{ width: 1, height: "80%", backgroundColor: "#67777E", opacity: 0.5 }} />
                <div className="perfil_container" style={{ display: "inline-flex", gap: 4, alignItems: "center" }}>
                    <img src={PerfilImg} alt={PerfilImg} width={30} height={30} style={{
                        borderRadius: 90
                    }} />
                    <div style={{ display: "flex", flexDirection: "column" }}>
                        <span style={{ fontSize: 13, fontWeight: "600" }}>Capitan</span>
                        <span className="mutedFored" style={{ fontSize: 12 }}>Comandante</span>
                    </div>
                </div>
            </div>
        </div>
    )

}