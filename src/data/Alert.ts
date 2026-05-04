export default interface Alert {
  severity: "critical" | "warning";
  is_read: string;
  description: string;
  title: string;
  type: 'weather' | 'technical' | 'compliance' | 'route_change';
  vessel_name: string;
  resolved: string;
  id: string;
  created_date: string;
  updated_date: string;
  created_by_id: string;
  created_by: string;
  is_sample: string;
}

export const dataAlerts: Alert[] = [
  {
    severity: "critical",
    is_read: "false",
    description: "Sistema de baja presión con vientos de 55 nudos detectado en ruta del MV Atlántico.",
    title: "Tormenta tropical acercándose",
    type: "weather",
    vessel_name: "MV Atlántico",
    resolved: "false",
    id: "69e84a951f8e3824e3e8d2c7",
    created_date: "2026-04-22T04:12:05.153000",
    updated_date: "2026-04-22T04:12:05.153000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  },
  {
    severity: "critical",
    is_read: "false",
    description: "Temperatura del motor auxiliar #2 del MV Neptuno excede los límites normales.",
    title: "Motor #2 sobrecalentamiento",
    type: "technical",
    vessel_name: "MV Neptuno",
    resolved: "false",
    id: "69e84a951f8e3824e3e8d2c8",
    created_date: "2026-04-22T04:12:05.153000",
    updated_date: "2026-04-22T04:12:05.153000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  },
  {
    severity: "warning",
    is_read: "false",
    description: "La certificación STCW de Juan Pérez vence en 15 días.",
    title: "Certificación de tripulante por vencer",
    type: "compliance",
    vessel_name: "MV Pacífico Sur",
    resolved: "false",
    id: "69e84a951f8e3824e3e8d2c9",
    created_date: "2026-04-22T04:12:05.153000",
    updated_date: "2026-04-22T04:12:05.153000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  },
  {
    severity: "warning",
    is_read: "true",
    description: "MV Tritón reporta nivel de combustible al 40%.",
    title: "Nivel de combustible bajo",
    type: "technical",
    vessel_name: "MV Tritón",
    resolved: "false",
    id: "69e84a951f8e3824e3e8d2ca",
    created_date: "2026-04-22T04:12:05.153000",
    updated_date: "2026-04-22T04:12:05.153000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  },
  {
    severity: "warning",
    is_read: "false",
    description: "MV Estrella Marina se ha desviado 12 millas náuticas de la ruta programada.",
    title: "Desvío de ruta detectado",
    type: "route_change",
    vessel_name: "MV Estrella Marina",
    resolved: "false",
    id: "69e84a951f8e3824e3e8d2cb",
    created_date: "2026-04-22T04:12:05.153000",
    updated_date: "2026-04-22T04:12:05.153000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  }
];