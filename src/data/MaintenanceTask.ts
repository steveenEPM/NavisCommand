export default interface MaintenanceTask {
  notes: string;
  vessel_id: string;
  description: string;
  vessel_name: string;
  title: string;
  priority: string;
  category: string;
  scheduled_date: string;
  status: string;
  completed_date: string;
  assigned_to: string;
  id: string;
  created_date: string;
  updated_date: string;
  created_by_id: string;
  created_by: string;
  is_sample: string;
}

export const dataMaintenanceTasks: MaintenanceTask[] = [
  {
    notes: "",
    vessel_id: "",
    description: "Aplicación de pintura en zona de flotación",
    vessel_name: "MV Pacífico Sur",
    title: "Pintura anticorrosiva de casco",
    priority: "bajo",
    category: "hull",
    scheduled_date: "2026-05-10",
    status: "pending",
    completed_date: "",
    assigned_to: "",
    id: "69e84a961f8e3824e3e8d2ec",
    created_date: "2026-04-22T04:12:06.156000",
    updated_date: "2026-04-22T04:12:06.156000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  },
  {
    notes: "",
    vessel_id: "",
    description: "Inspección y certificación de equipos de salvamento",
    vessel_name: "MV Caribe Express",
    title: "Revisión de botes salvavidas",
    priority: "medio",
    category: "safety",
    scheduled_date: "2026-04-15",
    status: "resolved",
    completed_date: "2026-04-18",
    assigned_to: "",
    id: "69e84a961f8e3824e3e8d2ed",
    created_date: "2026-04-22T04:12:06.156000",
    updated_date: "2026-04-22T04:12:06.156000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  },
  {
    notes: "",
    vessel_id: "",
    description: "Cambio de sellos y rodamientos",
    vessel_name: "MV Estrella Marina",
    title: "Reparación bomba de agua de lastre",
    priority: "medio",
    category: "plumbing",
    scheduled_date: "2026-04-22",
    status: "in_progress",
    completed_date: "",
    assigned_to: "Miguel Torres",
    id: "69e84a961f8e3824e3e8d2ee",
    created_date: "2026-04-22T04:12:06.156000",
    updated_date: "2026-04-22T04:12:06.156000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  },
  {
    notes: "",
    vessel_id: "",
    description: "Inspección del tablero principal y cableado",
    vessel_name: "MV Coral Bay",
    title: "Revisión sistema eléctrico",
    priority: "crítico",
    category: "electrical",
    scheduled_date: "2026-04-23",
    status: "pending",
    completed_date: "",
    assigned_to: "Andrés López",
    id: "69e84a961f8e3824e3e8d2ef",
    created_date: "2026-04-22T04:12:06.156000",
    updated_date: "2026-04-22T04:12:06.156000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  },
  {
    notes: "",
    vessel_id: "",
    description: "Mantenimiento rutinario cada 1000 horas",
    vessel_name: "MV Horizonte",
    title: "Cambio de aceite motor principal",
    priority: "bajo",
    category: "engine",
    scheduled_date: "2026-05-01",
    status: "pending",
    completed_date: "",
    assigned_to: "",
    id: "69e84a961f8e3824e3e8d2f0",
    created_date: "2026-04-22T04:12:06.156000",
    updated_date: "2026-04-22T04:12:06.156000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  },
  {
    notes: "",
    vessel_id: "",
    description: "Mantenimiento programado de 30,000 horas",
    vessel_name: "MV Tritón",
    title: "Revisión general del motor principal",
    priority: "alto",
    category: "engine",
    scheduled_date: "2026-04-22",
    status: "in_progress",
    completed_date: "",
    assigned_to: "Carlos Méndez",
    id: "69e84a961f8e3824e3e8d2e9",
    created_date: "2026-04-22T04:12:06.155000",
    updated_date: "2026-04-22T04:12:06.155000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  },
  {
    notes: "",
    vessel_id: "",
    description: "Cambio preventivo de filtros primarios y secundarios",
    vessel_name: "MV Neptuno",
    title: "Reemplazo de filtros de combustible",
    priority: "alto",
    category: "engine",
    scheduled_date: "2026-04-25",
    status: "pending",
    completed_date: "",
    assigned_to: "Roberto Díaz",
    id: "69e84a961f8e3824e3e8d2ea",
    created_date: "2026-04-22T04:12:06.155000",
    updated_date: "2026-04-22T04:12:06.155000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  },
  {
    notes: "",
    vessel_id: "",
    description: "Calibración y prueba del radar de navegación",
    vessel_name: "MV Atlántico",
    title: "Calibración de radar ARPA",
    priority: "medio",
    category: "navigation",
    scheduled_date: "2026-04-28",
    status: "pending",
    completed_date: "",
    assigned_to: "",
    id: "69e84a961f8e3824e3e8d2eb",
    created_date: "2026-04-22T04:12:06.155000",
    updated_date: "2026-04-22T04:12:06.155000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  }
];