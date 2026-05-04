import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';


import type Vessel from "../data/vecel"
import { Icon_Map } from '../components/icon';

// Corregido: Prop type debe ser un Array (Vessel[])
export default function Container1({ data }: { data: Vessel[] }) {


    // 2. Filtramos los datos (Ahora funcionará porque 'data' es un array)
    const filterData = data.filter((e) => e.status === "navigating");
    const centerPosition: [number, number] = [15, -75];



    return (
        <>
            <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
                <div style={{ display: "inline-flex", gap: 6, alignItems: "center" }}>
                    <Icon_Map size={20} color="#109379" />
                    <h2>Mapa de Navegación</h2>
                </div>
                <span style={{ color: "#67777E" }}>{filterData.length} embarcaciones activas</span>
            </div>
            {/**@ts-ignore */}
            <MapContainer center={centerPosition} zoom={2.5} style={{ height: "350px", width: "100%", borderRadius: 6 }}>
                {/* Si sigues recibiendo el error de tipo en 'attribution', 
               usa // @ts-ignore justo arriba de la línea o asegúrate de 
               que tu versión de @types/leaflet esté actualizada. 
            */}
                <TileLayer
                    // @ts-ignore
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />


                {filterData.map((vessel) => (
                    <Marker
                        key={vessel.id}
                        position={[parseFloat(vessel.latitude), parseFloat(vessel.longitude)]}

                    >
                        <Popup>
                            <strong>{vessel.name}</strong><br />
                            Combustible: {vessel.fuel_level}%<br />
                            Ruta: {vessel.current_route || "Sin ruta"}
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>

        </>
    );
}

