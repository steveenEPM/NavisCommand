export interface Voyage {
  cargo_weight: string;
  notes: string;
  distance_nm: string;
  origin: string;
  departure_date: string;
  destination: string;
  vessel_id: string;
  fuel_consumption: string;
  cargo_type: string;
  vessel_name: string;
  arrival_date: string;
  status: string;
  id: string;
  created_date: string;
  updated_date: string;
  created_by_id: string;
  created_by: string;
  is_sample: string;
}

export const dataVoyages: Voyage[] = [
  {
    cargo_weight: "32000",
    notes: "Carga refrigerada a bordo",
    distance_nm: "1100",
    origin: "Miami, FL",
    departure_date: "2026-04-20T08:00:00Z",
    destination: "Cartagena, Colombia",
    vessel_id: "",
    fuel_consumption: "4500",
    cargo_type: "Contenedores",
    vessel_name: "MV Atlántico",
    arrival_date: "2026-04-24T14:00:00Z",
    status: "active",
    id: "69e84a951f8e3824e3e8d2cc",
    created_date: "2026-04-22T04:12:05.695000",
    updated_date: "2026-04-22T04:12:05.695000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  },
  {
    cargo_weight: "55000",
    notes: "",
    distance_nm: "380",
    origin: "Cartagena, Colombia",
    departure_date: "2026-04-21T06:00:00Z",
    destination: "Colón, Panamá",
    vessel_id: "",
    fuel_consumption: "2800",
    cargo_type: "Petróleo crudo",
    vessel_name: "MV Pacífico Sur",
    arrival_date: "2026-04-22T18:00:00Z",
    status: "active",
    id: "69e84a951f8e3824e3e8d2cd",
    created_date: "2026-04-22T04:12:05.695000",
    updated_date: "2026-04-22T04:12:05.695000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  },
  {
    cargo_weight: "0",
    notes: "",
    distance_nm: "260",
    origin: "San Juan, PR",
    departure_date: "2026-04-22T10:00:00Z",
    destination: "Santo Domingo, RD",
    vessel_id: "",
    fuel_consumption: "1200",
    cargo_type: "Pasajeros",
    vessel_name: "MV Estrella Marina",
    arrival_date: "2026-04-23T06:00:00Z",
    status: "active",
    id: "69e84a951f8e3824e3e8d2ce",
    created_date: "2026-04-22T04:12:05.695000",
    updated_date: "2026-04-22T04:12:05.695000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  },
  {
    cargo_weight: "48000",
    notes: "",
    distance_nm: "1450",
    origin: "Valparaíso, Chile",
    departure_date: "2026-04-19T16:00:00Z",
    destination: "Callao, Perú",
    vessel_id: "",
    fuel_consumption: "5200",
    cargo_type: "Mineral de cobre",
    vessel_name: "MV Neptuno",
    arrival_date: "2026-04-23T08:00:00Z",
    status: "active",
    id: "69e84a951f8e3824e3e8d2cf",
    created_date: "2026-04-22T04:12:05.695000",
    updated_date: "2026-04-22T04:12:05.695000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  },
  {
    cargo_weight: "42000",
    notes: "",
    distance_nm: "1050",
    origin: "Buenos Aires, Argentina",
    departure_date: "2026-04-22T04:00:00Z",
    destination: "Santos, Brasil",
    vessel_id: "",
    fuel_consumption: "3600",
    cargo_type: "Granos",
    vessel_name: "MV Horizonte",
    arrival_date: "2026-04-24T10:00:00Z",
    status: "active",
    id: "69e84a951f8e3824e3e8d2d0",
    created_date: "2026-04-22T04:12:05.695000",
    updated_date: "2026-04-22T04:12:05.695000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  },
  {
    cargo_weight: "28000",
    notes: "",
    distance_nm: "1320",
    origin: "Colón, Panamá",
    departure_date: "2026-04-25T08:00:00Z",
    destination: "Veracruz, México",
    vessel_id: "",
    fuel_consumption: "4100",
    cargo_type: "Contenedores",
    vessel_name: "MV Caribe Express",
    arrival_date: "2026-04-29T16:00:00Z",
    status: "planned",
    id: "69e84a951f8e3824e3e8d2d1",
    created_date: "2026-04-22T04:12:05.695000",
    updated_date: "2026-04-22T04:12:05.695000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  },
  {
    cargo_weight: "3800",
    notes: "",
    distance_nm: "620",
    origin: "Guayaquil, Ecuador",
    departure_date: "2026-04-30T06:00:00Z",
    destination: "Callao, Perú",
    vessel_id: "",
    fuel_consumption: "800",
    cargo_type: "Productos pesqueros",
    vessel_name: "MV Coral Bay",
    arrival_date: "2026-05-02T14:00:00Z",
    status: "planned",
    id: "69e84a951f8e3824e3e8d2d2",
    created_date: "2026-04-22T04:12:05.695000",
    updated_date: "2026-04-22T04:12:05.695000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  }
];