import { Icon_CheckCircle, Icon_Inbox, Icon_Shield, Icon_Task, Icon_Weight } from "../components/icon"
import { H2Icon } from "../components/iconDiv"
import { DivCpt } from "../components/ortns.div2"
import type { Voyage } from "../data/Voyage."
import useElementOnScreen from "../hooks/scroolFade"

export default function Container2({ data }: {
    data: Voyage[]
}) {

    return (
        <>
            <div className="ctnrs ctnr1 cards">
                <Ctnr1 data={data} />
            </div>
            <div className="ctnrs ctnr2 cards">
                <Ctnr2 />
            </div>
        </>
    )
}


function Ctnr1({ data }: {
    data: Voyage[]
}) {

    return (
        <>
            <H2Icon title="Manifiesto de Carga" Icon={Icon_Inbox} />
            <div style={{ display: "flex", flexDirection: "column", gap: 10, overflowY: "scroll", height: "90%", padding: "5px 12px" }}>
                {
                    data.map((values, index) => (
                        <div key={index}>
                            <Component1 data={values} />
                        </div>
                    ))
                }
            </div>
        </>
    )

}



const Component1 = ({ data }: { data: Voyage }) => {

    const { cargo_weight, origin, cargo_type, vessel_name, destination } = data
    const { containerRef, isVisible } = useElementOnScreen()


    return (
        <div
            className={`fade-in-section cards ${isVisible ? 'is-visible' : ''}`}
            ref={containerRef}
            style={{ width: "94%", display: "flex", flexDirection: "column", gap: 1, padding: "12px 16px", boxShadow: "0px 0px 2px black", borderRadius: 8 }}
        >
            <div style={{ display: "inline-flex", justifyContent: "space-between", width: "100%" }}>
                <h3 style={{ fontSize: 16, fontWeight: "600" }}>{vessel_name}</h3>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 4, backgroundColor: "#E0F5F1", padding: "4px 6px", borderRadius: 6 }}>
                    <Icon_Task size={16} color="#109379" />
                    <span style={{ color: "#109379", fontSize: 12, fontWeight: "600" }}>B/L Activo</span>
                </div>
            </div>
            <span className="mutedFored">{origin} a {destination}</span>
            <div style={{ display: "inline-flex",gap:20 }}>
                <DivCpt title={cargo_type} Icon={Icon_Inbox} />
                <DivCpt title={+cargo_weight > 0 ? `${cargo_weight} t` : "N/A"} Icon={Icon_Weight} />
            </div>
        </div>
    )
}


function Ctnr2() {

    return (
        <>
            <H2Icon title="Manifiesto de Carga" Icon={Icon_Shield} />
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {
                    certificados.map((value, index) => (
                        <div key={index} style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                            <Icon_CheckCircle size={20} color="#109379" />
                            <span>{value}</span>
                        </div>
                    ))
                }
            </div>

        </>
    )

}


const certificados = [
    "Certificado de Seguridad Marítima",
    "Plan de Gestión de Basura (MARPOL)",
    "Certificado Internacional de Arqueo",
    "Plan de Emergencia (SOPEP)",
    "Certificado de Líneas de Carga",
    "Libro de Registro de Hidrocarburos",
    "Certificación ISPS",
    "Documento de Cumplimiento ISM",
    "Certificado de Radio",
    "Declaración Sanitaria Marítima"
];