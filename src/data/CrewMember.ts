export default interface CrewMember {
  role: string;
  phone: string;
  shift: string;
  name: string;
  photo_url: string;
  vessel_name: string;
  hours_worked_week: string;
  certification_expiry: string;
  status: string;
  id: string;
  created_date: string;
  updated_date: string;
  created_by_id: string;
  created_by: string;
  is_sample: string;
}

export const dataCrew: CrewMember[] = [
  {
    role: "capitán",
    phone: "+507-6123-4567",
    shift: "mañana",
    name: "Capitán Alejandro Ríos",
    photo_url: "",
    vessel_name: "MV Atlántico",
    hours_worked_week: "42",
    certification_expiry: "2027-06-15",
    status: "on_duty",
    id: "69e84a951f8e3824e3e8d2d3",
    created_date: "2026-04-22T04:12:05.854000",
    updated_date: "2026-04-22T04:12:05.854000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  },
  {
    role: "primer oficial",
    phone: "+57-310-456-7890",
    shift: "mañana",
    name: "Juan Pérez",
    photo_url: "",
    vessel_name: "MV Pacífico Sur",
    hours_worked_week: "48",
    certification_expiry: "2026-05-07",
    status: "on_duty",
    id: "69e84a951f8e3824e3e8d2d4",
    created_date: "2026-04-22T04:12:05.854000",
    updated_date: "2026-04-22T04:12:05.854000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  },
  {
    role: "ingeniero",
    phone: "+58-412-234-5678",
    shift: "mañana",
    name: "Carlos Méndez",
    photo_url: "",
    vessel_name: "MV Tritón",
    hours_worked_week: "55",
    certification_expiry: "2027-01-20",
    status: "on_duty",
    id: "69e84a951f8e3824e3e8d2d5",
    created_date: "2026-04-22T04:12:05.854000",
    updated_date: "2026-04-22T04:12:05.854000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  },
  {
    role: "ingeniero",
    phone: "+56-9-8765-4321",
    shift: "tarde",
    name: "Roberto Díaz",
    photo_url: "",
    vessel_name: "MV Neptuno",
    hours_worked_week: "38",
    certification_expiry: "2026-12-01",
    status: "on_duty",
    id: "69e84a951f8e3824e3e8d2d6",
    created_date: "2026-04-22T04:12:05.854000",
    updated_date: "2026-04-22T04:12:05.854000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  },
  {
    role: "navegador",
    phone: "+1-787-555-0192",
    shift: "noche",
    name: "María González",
    photo_url: "",
    vessel_name: "MV Estrella Marina",
    hours_worked_week: "40",
    certification_expiry: "2027-03-10",
    status: "on_duty",
    id: "69e84a951f8e3824e3e8d2d7",
    created_date: "2026-04-22T04:12:05.854000",
    updated_date: "2026-04-22T04:12:05.854000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  },
  {
    role: "marinero de cubierta",
    phone: "+507-6234-5678",
    shift: "tarde",
    name: "Pedro Vargas",
    photo_url: "",
    vessel_name: "MV Atlántico",
    hours_worked_week: "44",
    certification_expiry: "2026-11-22",
    status: "on_duty",
    id: "69e84a951f8e3824e3e8d2d8",
    created_date: "2026-04-22T04:12:05.854000",
    updated_date: "2026-04-22T04:12:05.854000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  },
  {
    role: "médico",
    phone: "+1-787-555-0345",
    shift: "mañana",
    name: "Ana Martínez",
    photo_url: "",
    vessel_name: "MV Estrella Marina",
    hours_worked_week: "36",
    certification_expiry: "2026-08-30",
    status: "on_duty",
    id: "69e84a951f8e3824e3e8d2d9",
    created_date: "2026-04-22T04:12:05.854000",
    updated_date: "2026-04-22T04:12:05.854000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  },
  {
    role: "cocinar",
    phone: "+54-11-4567-8901",
    shift: "mañana",
    name: "Luis Fernández",
    photo_url: "",
    vessel_name: "MV Horizonte",
    hours_worked_week: "50",
    certification_expiry: "2027-09-14",
    status: "on_duty",
    id: "69e84a951f8e3824e3e8d2da",
    created_date: "2026-04-22T04:12:05.854000",
    updated_date: "2026-04-22T04:12:05.854000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  },
  {
    role: "primer oficial",
    phone: "+52-55-1234-5678",
    shift: "libre",
    name: "Diego Salazar",
    photo_url: "",
    vessel_name: "MV Caribe Express",
    hours_worked_week: "0",
    certification_expiry: "2027-04-18",
    status: "off_duty",
    id: "69e84a951f8e3824e3e8d2db",
    created_date: "2026-04-22T04:12:05.854000",
    updated_date: "2026-04-22T04:12:05.854000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  },
  {
    role: "marinero de cubierta",
    phone: "+56-9-6543-2109",
    shift: "mañana",
    name: "Fernando Castro",
    photo_url: "",
    vessel_name: "MV Neptuno",
    hours_worked_week: "46",
    certification_expiry: "2026-07-05",
    status: "on_duty",
    id: "69e84a951f8e3824e3e8d2dc",
    created_date: "2026-04-22T04:12:05.854000",
    updated_date: "2026-04-22T04:12:05.854000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  },
  {
    role: "capitán",
    phone: "+54-11-9876-5432",
    shift: "mañana",
    name: "Valentina Reyes",
    photo_url: "",
    vessel_name: "MV Horizonte",
    hours_worked_week: "42",
    certification_expiry: "2028-02-28",
    status: "on_duty",
    id: "69e84a951f8e3824e3e8d2dd",
    created_date: "2026-04-22T04:12:05.854000",
    updated_date: "2026-04-22T04:12:05.854000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  },
  {
    role: "ingeniero",
    phone: "+593-9-9876-5432",
    shift: "mañana",
    name: "Andrés López",
    photo_url: "",
    vessel_name: "MV Coral Bay",
    hours_worked_week: "39",
    certification_expiry: "2026-10-15",
    status: "on_duty",
    id: "69e84a951f8e3824e3e8d2de",
    created_date: "2026-04-22T04:12:05.854000",
    updated_date: "2026-04-22T04:12:05.854000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  }
];