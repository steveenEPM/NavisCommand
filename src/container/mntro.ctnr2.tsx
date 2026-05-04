import { useState, type ComponentType, type CSSProperties } from "react"
import { Icon_CheckCircle, Icon_Inbox, Icon_Play, Icon_Task, Icon_Timer, Icon_Warning } from "../components/icon"
import type MaintenanceTask from "../data/MaintenanceTask"
import { onDateChange } from "../utils/date"
import type InventoryItem from "../data/InventoryItem"
import { Buttons } from "../components/mnto.button1"

export default function Container2({ maintenence, iventory }: {
    maintenence: MaintenanceTask[]
    iventory: InventoryItem[]
}) {


    return (
        <>
            <div className="ctnrs ctnr1 fadeInup" style={{height:700}}>
                <Ctnr1 data={maintenence} />
            </div>
            <div className="ctnrs ctnr2 fadeInup" style={{animationDelay:"400ms"}}>
                <Ctnr2 data={iventory} />
            </div>
        </>
    )

}


const divH2: CSSProperties = { display: "inline-flex", gap: 6, marginBottom: 6 }
const size: number = 26
const color: string = "#109379"
/**
 * Contenedor de Gestor de Tickets
 */
function Ctnr1({ data }: { data: MaintenanceTask[] }) {

    const [state, setState] = useState<string>("pending")

    //Pendiente
    const cantPend: number = data.filter(e => e.status == "pending").length
    //En proceso
    const cantPros: number = data.filter(e => e.status === "in_progress").length
    //Resultados
    const cantResult: number = data.filter(e => e.status === "resolved").length

    const filterData = data.filter(e => e.status === state)

    const onClick = (str: string) => setState(str)

    return (
        <>
            <div style={divH2}>
                <Icon_Task size={size} color={color} />
                <h2>Gestor de Tickets</h2>
            </div>
            <div style={{ padding: "6px 10px", display: "inline-flex", gap: 4, backgroundColor: "#F7F9F8", alignSelf: "flex-start", borderRadius: 12, marginBottom: 10 }}>
                <Buttons label="Pendientes" numero={cantPend} condition={"pending" === state} onClick={() => onClick("pending")} />
                <Buttons label="En Proceso" numero={cantPros} condition={"in_progress" === state} onClick={() => onClick("in_progress")} />
                <Buttons label="Resueltas" numero={cantResult} condition={"resolved" === state} onClick={() => onClick("resolved")} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {
                    filterData.map((value, index) =>
                        <div className="fadeInright" key={index} style={{ animationDelay: `${0.5 * index} s` }}>
                            <Components1 data={value} />
                        </div>
                    )
                }
            </div>

        </>
    )
}

const keys: Record<string, { color: string, divColor: string }> = {
    bajo: {
        color: "#237dbd",
        divColor: "#daf2f8"
    },
    medio: {
        color: "#F4C02C",
        divColor: "#f2efbe"
    },
    alto: {
        color: "#E88C49",
        divColor: "#F8EFE6"
    },
    crítico: {
        color: "#EF5465",
        divColor: "#F9E8E8"
    },
}

const keysStatus: Record<string, { color2: string, divColor2: string, Icon: ComponentType<{ size: number, color: string }> }> = {
    pending: {
        color2: "#67777E",
        divColor2: "#F7F9F8",
        Icon: Icon_Timer
    },
    in_progress: {
        color2: "#F4C025",
        divColor2: "#f4efe0",
        Icon: Icon_Play
    },
    resolved: {
        color2: "#0D735E",
        divColor2: "#EEF6F5",
        Icon: Icon_CheckCircle
    }
}

const Components1 = ({ data }: { data: MaintenanceTask }) => {

    const { title, vessel_name, priority, status, scheduled_date } = data
    const { color } = keys[priority]
    const { color2, divColor2, Icon } = keysStatus[status]

    return (
        <div style={{ display: "inline-flex", justifyContent: "space-between" }}>
            <div style={{ display: "inline-flex", alignItems: "flex-start", gap: 10 }}>
                <div style={{ backgroundColor: divColor2, width: 30, height: 30, borderRadius: 30, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Icon size={20} color={color2} />
                </div>
                <div style={{ display: "flex", flexDirection: "column" }}>
                    <h3>{title}</h3>
                    <span>{vessel_name}</span>
                    <div style={{ display: "inline-flex", gap: 12, alignItems: "center" }}>
                        <span style={{ color, fontWeight: "bold", borderRadius: 8, textTransform: "capitalize" }}>{priority}</span>
                        <span style={{ fontWeight: 400, fontSize: 12 }}>{onDateChange(`${scheduled_date}T04:12:06.156000`, "DD/MM/YYYY")}</span>
                    </div>
                </div>
            </div>
        </div>
    )
}



//** */

function Ctnr2({ data }: { data: InventoryItem[] }) {

    return (
        <>
            <div style={divH2}>
                <Icon_Inbox size={size} color={color} />
                <h2>Inventario de Repuestos</h2>
            </div>
            <div style={{ height: 300, overflowY: "scroll" }}>
                {
                    data.map((value, index) => (
                        <div key={index}>
                            <Components2 data={value} />
                        </div>
                    ))
                }
            </div>
        </>
    )
}


const Components2 = ({ data }: { data: InventoryItem }) => {

    const { quantity, name, part_number, location } = data
    const format: number = +quantity
    const condition: boolean = format > 2

    const size: number = 20
    const color: string = condition ? "#2B9F88" : "#EF4B43"
    const divColor: string = condition ? "#E0EFEB" : "#F6E7E6"
    

    return (
        <div style={{ display: "inline-flex", gap: 6, padding: "12px 16px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: divColor, width: 30, height: 30, borderRadius: 6 }}>
                {condition ? <Icon_Inbox size={size} color={color} /> : <Icon_Warning size={size} color={color} />}
            </div>
            <div>
                <h3>{name}</h3>
                <span>{`${part_number} ${location}`}</span>
            </div>
            <div style={{alignSelf:"flex-start"}}>
                <span>{format} uds</span>
            </div>
        </div>
    )

}