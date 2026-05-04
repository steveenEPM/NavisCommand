
import { parseISO} from 'date-fns';
import {  DayPicker } from 'react-day-picker';
import { es } from 'date-fns/locale';
import 'react-day-picker/dist/style.css'; // Asegúrate de tener esto

import type MaintenanceTask from "../data/MaintenanceTask";
import { Icon_Calendar, Icon_Swap } from "../components/icon";
import type Vessel from "../data/vecel";


export default function Container1({ maintenace, vessel }: {
    maintenace: MaintenanceTask[],
    vessel: Vessel[]
}) {

    return (
        <>
            <div className="ctnrs ctnr1 fadeInup">
                <Ctnr1 data={maintenace} />
            </div>
            <div className="ctnrs ctnr2 fadeInup" style={{animationDelay:"500ms"}}>
                <Ctnr2 data={vessel} />
            </div>
        </>
    )
}

// 3. Define un mapa de colores para tus estados (puedes ajustar los colores CSS)
const STATUS_COLORS: Record<MaintenanceTask['status'], string> = {
    pending: '#ffcc00', // Amarillo
    in_progress: '#ff6600', // Naranja
    completed: '#00cc66', // Verde
    cancelled: '#666666', // Gris
};

const size: number = 26
const color: string = "#109379"

function Ctnr1({ data }: { data: MaintenanceTask[] }) {
    // Prepara los modificadores: queremos que los días con tareas se identifiquen
    const modifiers = {
        withTask: data.map(task => parseISO(task.scheduled_date)),
    };



    return (
        <>
            <div style={{ display: "inline-flex", gap: 4, alignItems: "center" }}>
                <Icon_Calendar size={size} color={color} />
                <h2>Calendario de Mantenimiento</h2>
            </div>

            <DayPicker
                locale={es} // Usar español
                mode="single" // No necesitamos selección por defecto
                modifiers={modifiers} // Identificar los días con tareas

            />
            <div style={{ width: "100%", height: 1, borderRadius: 12, backgroundColor: "#67777E" }} />
            {/* Ejemplo de leyenda */}
            <div style={{ marginTop: '20px', display: 'flex', gap: '15px' }}>
                <strong>Leyenda:</strong>
                {Object.entries(STATUS_COLORS).map(([status, color]) => (
                    <div key={status} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: color }} />
                        <span style={{ textTransform: 'capitalize' }}>{status.replace('_', ' ')}</span>
                    </div>
                ))}
            </div>
        </>
    )
}

function Ctnr2({ data }: { data: Vessel[] }) {

    return (
        <>
            <div style={{ display: "inline-flex", gap: 4, alignItems: "center" }}>
                <Icon_Swap size={size} color={color} />
                <h2>Monitor de Vida Útil</h2>
            </div>
            <div>
                {
                    data.map((value, index) => (
                        <div key={index}>
                            <Component data={value} />
                        </div>
                    ))
                }
            </div>
        </>
    )

}


const Component = ({ data }: { data: Vessel }) => {

    const { name, engine_hours2 } = data

    const hours = 35000
    const hours_res = hours - engine_hours2
    const percentage = ((engine_hours2 / hours) * 100).toFixed(1);


    return (
        <div>
            <div style={{ display: "inline-flex", justifyContent: "space-between", width: "100%" }}>
                <h3 style={{ fontSize: 16 }}>{name}</h3>
                <strong style={{fontSize:13,color:"#415058",fontStyle:"initial"}}>{hours_res} hrs</strong>
            </div>
            <div className="barPrg">
                <div style={{ width: `${percentage}%`, height: 10, backgroundColor: "#109379" }} />
            </div>
            <span style={{color:"#415058",fontSize:11}}>{engine_hours2} hrs restantes de {hours}</span>
        </div>
    )
}