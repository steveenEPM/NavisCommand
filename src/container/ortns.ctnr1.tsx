import {  Icon_Directions_Boat, Icon_Group, Icon_Scanner, Icon_Water } from "../components/icon";
import { H2Icon } from "../components/iconDiv";
import type CrewMember from "../data/CrewMember";
import type Vessel from "../data/vecel";

import ImgUser from "../assets/iconUser.png"
import { calculateAverageFuel, calculateAverageWater } from "../utils/calculation";
import { DivCpt } from "../components/ortns.div1";
import useElementOnScreen from "../hooks/scroolFade";

export default function Container1({ dataMember, dataVessel }: {
    dataMember: CrewMember[]
    dataVessel: Vessel[]
}) {

    return (
        <>
            <div className="ctnrs ctnr1 cards">
                <Ctnr1 data={dataMember} />
            </div>
            <div className="ctnrs ctnr2 cards">
                <Ctnr2 data={dataVessel} />
            </div>
        </>
    )

}


function Ctnr1({ data }: {
    data: CrewMember[]
}) {



    return (
        <>
            <H2Icon title="Gestor de Turnos" Icon={Icon_Group} />
            <div style={{ display: "flex", flexDirection: "column", gap: 8, height: "90%", overflowY: "scroll" }}>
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



const shiftKey: Record<string, { color: string, background: string }> = {
    mañana: {
        color: "#d19d0e",
        background: "#f9f1d8"
    },
    tarde: {
        color: "#0d80b9",
        background: "#c2e3f2"
    },
    noche: {
        color: "#0d7963",
        background: "#cfe9e4"
    },
    libre: {
        color: "grey",
        background: "#ededed"
    },
}

const Component1 = ({ data }: { data: CrewMember }) => {

    const { name, role, vessel_name, shift, hours_worked_week } = data
    const { color, background } = shiftKey[shift]

    const { containerRef, isVisible } = useElementOnScreen()



    return (
        <div
            style={{ display: "inline-flex", justifyContent: "space-between", width: "100%" }}
            ref={containerRef}
            className={`fade-in-section ${isVisible ? 'is-visible' : ''}`}
        >
            <div className="ctnr1" style={{ display: "inline-flex", alignItems: "center" }}>
                <img src={ImgUser} alt={ImgUser} width={100} height={50} />
                <div style={{ transform: "translateX(-10px)" }}>
                    <h3 style={{ fontSize: 13 }}>{name}</h3>
                    <span className="mutedFored">{`${role} - ${vessel_name}`}</span>
                </div>
            </div>
            <div className="ctnr2" style={{ display: "inline-flex", gap: 4, alignItems: "center", alignSelf: "flex-start", marginRight: 12 }}>
                <span style={{ backgroundColor: background, color: color, padding: "2px 6px", borderRadius: 4, fontSize: 12, fontWeight: "600", textTransform: "capitalize" }}>{shift}</span>
                <span className="mutedFored" style={{ fontSize: 12 }}>{hours_worked_week} h</span>
            </div>
        </div>
    )
}


function Ctnr2({ data }: {
    data: Vessel[]
}) {

    const nevel_fuel: number = calculateAverageFuel(data)
    const nevel_water: number = calculateAverageWater(data)

    return (
        <>
            <H2Icon title="Control de Suministros" Icon={Icon_Directions_Boat} />
            <div style={{ display: "flex", flexDirection: "column", gap: 6, margin: "6px 0px" }}>
                <DivCpt Icon={Icon_Scanner} title="Combustible (Promedio)" level={nevel_fuel} colorIcon="#109379" />
                <DivCpt Icon={Icon_Water} title="Agua Potable (Promedio)" level={nevel_water} colorIcon="#269DD9" />
            </div>
            <div style={{ width: "100%", alignSelf: "center", height: 0.8, backgroundColor: "rgba(0,0,0,0.2)", margin: "12px 0px" }} />
            <div >
                <h3>Por Embarcación</h3>
                <div style={{ display: "block", flexDirection: "column", gap: 4 }}>
                    {
                        data.map((values, index) => (
                            <div key={index}>
                                <Component2 data={values} />
                            </div>
                        ))
                    }
                </div>
            </div>
        </>
    )
}

const Component2 = ({ data }: { data: Vessel }) => {

    let { name, fuel_level } = data
    return (
        <div style={{ display: "inline-flex", alignItems: "center", width: "100%", gap: 10 }}>
            <span className="mutedFored" style={{ width: 160 }}>{name}</span>
            <div style={{ display: "inline-flex", alignItems: "center", width: "100%", gap: 8 }}>
                <Icon_Scanner size={20} color="#109379" />
                <div style={{ borderRadius: 8, backgroundColor: "#badfd7", width: "100%", height: 12, overflow: "hidden" }}>
                    <div style={{ width: `${fuel_level}%`, height: "100%", backgroundColor: "#109379", borderRadius: 8 }} />
                </div>
                <span className="mutedFored">{fuel_level}%</span>
            </div>
        </div>
    )

}