import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';

import { Icon_Location, Icon_Scanner, Icon_Timer } from "../components/icon"
import type Vessel from "../data/vecel"
import { onDateChange } from "../utils/date"

export default function Container3({ data }: {
    data: Vessel[]
}) {

    let sizeIconH2: number = 22
    let colorIconH2: string = "#109379"

    return (
        <>
            <div className='ctnrs ctnr1'>
                <div className='ctnr_h2'>
                    <Icon_Timer size={sizeIconH2} color={colorIconH2} />
                    <h2 style={{ fontSize: 16 }}>Cronograma del Día</h2>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {
                        data.map((value, index) => (
                            <div key={index}>
                                <CtnrList1 data={value} />
                            </div>
                        ))
                    }
                </div>
            </div>

            <div className='ctnrs ctnr2'>
                <div className='ctnr_h2'>
                    <Icon_Scanner size={sizeIconH2} color={colorIconH2} />
                    <h2 style={{ fontSize: 16 }}>Rendimiento de Flota</h2>
                </div>
                <CtnrBarChar data={data} />
            </div>
        </>
    )
}

const CtnrList1 = ({ data }: { data: Vessel }) => {

    const { name, current_route, flag, engine_hours, updated_date } = data

    return (
        <div
            className='ctnr_items'
            style={{
                padding: "8px 18px", borderRadius: 8, display: "flex", width: "90%", justifyContent: "space-between"
            }}
        >
            <div>
                <div />
                <div>
                    <h3 style={{ fontWeight: "700", fontSize: 16 }}>{name}</h3>
                    <div style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                        <Icon_Location size={13} />
                        <span>{current_route},{flag}</span>
                    </div>
                </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
                <strong style={{ fontWeight: "700" }}>{engine_hours}</strong>
                <span>ETA {onDateChange(updated_date, "D MMM")}</span>
            </div>
        </div>
    )
}


const CtnrBarChar = ({ data }: { data: Vessel[] }) => {

    // 1. Transformar los datos: convertimos strings a números para la gráfica
    const chartData = data.map((v) => ({
        name: v.name,
        fuel: parseInt(v.fuel_level, 10) || 0,
        water: parseInt(v.water_level, 10) || 0,
    }));

    return (
        <div style={{ width: '100%', height: '400px', backgroundColor: '#f9f9f9' }}>
            <ResponsiveContainer width="100%" height="100%">
                <BarChart
                    data={chartData}
                    margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                >
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="fuel" fill="#2EB89C" name="Combustible" />
                    <Bar dataKey="water" fill="#269DD9" name="Agua" />
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}