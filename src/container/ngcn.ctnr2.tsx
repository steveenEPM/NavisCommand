import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    type TooltipContentProps,
    ResponsiveContainer
} from 'recharts';

import { Icon_Bolt, Icon_Directions_Boat, Icon_Location } from "../components/icon"
import { DivItem } from "../components/ngcn.Div"
import type { Voyage } from "../data/Voyage."
import { calcularEficiencia } from "../utils/calculation"
import { onDateChange } from "../utils/date"

export default function Container2({ data }: {
    data: Voyage[]
}) {

    return (
        <>
            <div className="ctnrs ctnr1 cards fadeInup">
                <Ctnr1 data={data.reverse()} />
            </div>
            <div className="ctnrs ctnr2 cards fadeInup">
                <Ctnr2 data={data.filter(e => e.status === "active")} />
            </div>
        </>
    )
}


const sizeIcon: number = 20
const colorIcon: string = "#109379"

function Ctnr1({ data }: { data: Voyage[] }) {

    return (
        <>
            <div className='divH2'>
                <Icon_Directions_Boat size={sizeIcon} color={colorIcon} />
                <h2>Viajes Activos</h2>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {
                    data.map((values, index) => (
                        <div key={index}>
                            <Components1 data={values} />
                        </div>
                    ))
                }
            </div>
        </>
    )
}

const Components1 = ({ data }: { data: Voyage }) => {

    const { vessel_name, status, origin, destination, departure_date, arrival_date, cargo_type, distance_nm } = data

    return (
        <div className='cards item-cards' style={{ padding: "18px 18px", display: "flex", flexDirection: "column", borderRadius: 8, boxShadow: "0px 0px 2px grey" }}>
            <div style={{ display: "inline-flex", justifyContent: "space-between", width: "100%" }}>
                <h2 style={{ fontSize: 16, fontWeight: "600" }}>{vessel_name}</h2>
                <span style={{
                    padding: "8px 10px", borderRadius: 10,
                    backgroundColor: status === "active" ? "#cae1dc" : "#fff7df",
                    color: status === "active" ? "#219a82" : "#ae8c13",
                    fontWeight: "600",
                    textTransform: "capitalize"
                }}>
                    {status === "active" ? "en ruta" : "planificado"}
                </span>
            </div>
            <div style={{ display: "inline-flex", gap: 4, alignItems: "center", marginBottom: 6 }}>
                <Icon_Location size={18} color='#67777E' />
                <span style={{ color: "#67777E" }}>{origin} a {destination}</span>
            </div>
            <div style={{ display: "inline-flex", justifyContent: "space-between", paddingRight: 20 }}>
                <DivItem h3={"Salida"} labels={onDateChange(departure_date, "DD MMMM HH:mm")} />
                <DivItem h3={"ETA"} labels={onDateChange(arrival_date, "DD MMMM HH:mm")} />
                <DivItem h3={"Carga"} labels={cargo_type} />
                <DivItem h3={"Distancia"} labels={distance_nm} />
            </div>
        </div>
    )
}
function Ctnr2({ data }: { data: Voyage[] }) {

    // 1. Procesamos los datos para el gráfico
    const charData = data.map(v => ({
        name: v.vessel_name,
        pv: calcularEficiencia(+v.distance_nm, +v.fuel_consumption),
    }))

    return (
        <>
            <div className='divH2'>
                <Icon_Bolt size={sizeIcon} color={colorIcon} />
                <h2>Optimización de Rutas</h2>
            </div>
            <span className='mutedFored' style={{marginBottom:10}}>NM por 100L de consumo — Mayor es mejor</span>

            <div style={{ width: '100%', height: 300 }}>
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart
                        layout="vertical" // Cambia la orientación a horizontal
                        width={400}
                        height={300}
                        data={charData} // Usar los datos mapeados
                        margin={{
                            top: 5,
                            right: 30,
                            left: 40,
                            bottom: 5,
                        }}
                    >
                        <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                        {/* El eje X ahora es el numérico */}
                        <XAxis type="number" />
                        {/* El eje Y ahora muestra los nombres */}
                        <YAxis
                            dataKey="name"
                            type="category"
                            width={100}
                            tick={{ fontSize: 12, fill: '#666' }}
                            domain={[0, 100]}
                            tickCount={5}
                        />
                        <Tooltip content={CustomTooltip} />
                        <Bar
                            dataKey="pv"
                            fill="#109379" // Color verde de la imagen
                            barSize={20}
                            radius={[0, 4, 4, 0]} // Redondeado en las puntas
                        />
                    </BarChart>
                </ResponsiveContainer>

            </div>
        </>
    )
}

const CustomTooltip = ({ active, payload, label }: TooltipContentProps) => {
    const isVisible = active && payload && payload.length;

    return (
        <div className="custom-tooltip" style={{ visibility: isVisible ? 'visible' : 'hidden',backgroundColor:"#FFFFFF",padding:"13px 16px",borderRadius:12,boxShadow:"0px 0px 3px grey"}}>
            {isVisible && (
                <>
                    <p style={{fontSize:14}}>{`${label}`}</p>
                    <p className="desc" style={{color:"#109379"}}>{`Eficiencia: ${payload[0].value}`}</p>
                </>
            )}
        </div>
    )
}