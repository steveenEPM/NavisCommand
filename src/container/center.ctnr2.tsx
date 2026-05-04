import { Icon_Navigation, Icon_Settings, Icon_Thunderstorm, Icon_Warning } from "../components/icon"
import type Alert from "../data/Alert"
import { theme } from "../styles/color"

export default function Container2({ alerts }: {
    alerts: Alert[]
}) {

    return (
        <>
            <div style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 4 }}>
                <Icon_Warning color={theme.destructive} size={20} />
                <h2 style={{ fontSize: 16 }}>Alertas Prioritarias</h2>
                <span style={{ borderWidth: 1, backgroundColor: "#EEF6F5", width: 20, height: 20, borderRadius: 180, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {alerts.length}
                </span>
            </div>
            <div className="scroll_alert">
                {
                    alerts.map((key, index) => (
                        <div key={index} style={{ marginBlock: 10, animationDelay: `${0.2*index}s` }} className="fadeInright">
                            <Component data={key} />
                        </div>
                    ))
                }
            </div>
        </>
    )
}

const keysTypes = {
    weather: Icon_Thunderstorm,
    technical: Icon_Settings,
    compliance: Icon_Warning,
    route_change: Icon_Navigation
}

const keySeverity: Record<string, { background: string, color: string, state: string }> = {
    critical: {
        background: "#FAEAE9",
        color: "#EF4343",
        state: "CRÍTICO"
    },
    warning: {
        background: "#FAF6E6",
        color: "#F7CD37",
        state: "AVISO"
    }
}

const Component = ({ data }: { data: Alert }) => {

    let { title, type, severity, description, vessel_name } = data

    const Icon = keysTypes[type]
    const { color, state, background } = keySeverity[severity]



    return (
        <div style={{ backgroundColor: background, borderRadius: 12, padding: "8px 16px", display: "flex", flexDirection: "column", border: `1px solid ${color}` }}>
            <div style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: 8 }}>
                <Icon color={color} size={20} />
                <h3 style={{ color }}>{title}</h3>
                <span style={{fontSize:11, textTransform: "uppercase", color: "#FCFDFC", backgroundColor: color, padding: "3px 3px", borderRadius: 8, fontWeight: "700" }}>{state}</span>
            </div>
            <span style={{ color }}>{description}</span>
            <span style={{ color }}>{vessel_name}</span>
        </div>
    )

}