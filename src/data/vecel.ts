export default interface Vessel {
  flag: string;
  fuel_level: string;
  image_url: string;
  latitude: string;
  capacity_tons: string;
  engine_hours: string;
  engine_hours2:number;
  type: string;
  imo_number: string;
  current_route: string;
  name: string;
  water_level: string;
  status: string;
  longitude: string;
  id: string;
  created_date: string;
  updated_date: string;
  created_by_id: string;
  created_by: string;
  is_sample: string;
}

export const dataVessels: Vessel[] = [
  {
    flag: "Panamá",
    fuel_level: "72",
    image_url: "",
    latitude: "25.761",
    capacity_tons: "45000",
    engine_hours: "03:00",
    engine_hours2:22550,
    type: "cargo",
    imo_number: "IMO9234567",
    current_route: "Miami → Cartagena",
    name: "MV Atlántico",
    water_level: "85",
    status: "navigating",
    longitude: "-80.1918",
    id: "69e84a951f8e3824e3e8d2bf",
    created_date: "2026-04-22T04:12:05.125000",
    updated_date: "2026-04-22T04:12:05.125000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  },
  {
    flag: "Colombia",
    fuel_level: "58",
    image_url: "",
    latitude: "10.3932",
    capacity_tons: "60000",
    engine_hours: "09:00",
    engine_hours2:26080,
    type: "tanker",
    imo_number: "IMO9345678",
    current_route: "Cartagena → Colón",
    name: "MV Pacífico Sur",
    water_level: "63",
    status: "navigating",
    longitude: "-75.5146",
    id: "69e84a951f8e3824e3e8d2c0",
    created_date: "2026-04-22T04:12:05.125000",
    updated_date: "2026-04-22T04:12:05.125000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  },
  {
    flag: "México",
    fuel_level: "95",
    image_url: "",
    latitude: "9.3547",
    capacity_tons: "32000",
    engine_hours: "10:00",
    engine_hours2:19220,
    type: "cargo",
    imo_number: "IMO9456789",
    current_route: "",
    name: "MV Caribe Express",
    water_level: "90",
    status: "in_port",
    longitude: "-79.9053",
    id: "69e84a951f8e3824e3e8d2c1",
    created_date: "2026-04-22T04:12:05.125000",
    updated_date: "2026-04-22T04:12:05.125000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  },
  {
    flag: "España",
    fuel_level: "81",
    image_url: "",
    latitude: "18.4655",
    capacity_tons: "18000",
    engine_hours: "13:00",
    engine_hours2:28660,
    type: "passenger",
    imo_number: "IMO9567890",
    current_route: "San Juan → Santo Domingo",
    name: "MV Estrella Marina",
    water_level: "77",
    status: "navigating",
    longitude: "-66.1057",
    id: "69e84a951f8e3824e3e8d2c2",
    created_date: "2026-04-22T04:12:05.125000",
    updated_date: "2026-04-22T04:12:05.125000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  },
  {
    flag: "Chile",
    fuel_level: "45",
    image_url: "",
    latitude: "-33.4489",
    capacity_tons: "55000",
    engine_hours: "14:00",
    engine_hours2:14900,
    type: "cargo",
    imo_number: "IMO9678901",
    current_route: "Valparaíso → Callao",
    name: "MV Neptuno",
    water_level: "52",
    status: "navigating",
    longitude: "-70.6693",
    id: "69e84a951f8e3824e3e8d2c3",
    created_date: "2026-04-22T04:12:05.125000",
    updated_date: "2026-04-22T04:12:05.125000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  },
  {
    flag: "Ecuador",
    fuel_level: "88",
    image_url: "",
    latitude: "-2.2032",
    capacity_tons: "5000",
    engine_hours: "16:00",
    engine_hours2:9400,
    type: "fishing",
    imo_number: "IMO9789012",
    current_route: "",
    name: "MV Coral Bay",
    water_level: "92",
    status: "in_port",
    longitude: "-79.8973",
    id: "69e84a951f8e3824e3e8d2c4",
    created_date: "2026-04-22T04:12:05.125000",
    updated_date: "2026-04-22T04:12:05.125000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  },
  {
    flag: "Venezuela",
    fuel_level: "40",
    image_url: "",
    latitude: "10.5",
    capacity_tons: "2000",
    engine_hours: "18:00",
    engine_hours2:3800,
    type: "tugboat",
    imo_number: "IMO9890123",
    current_route: "",
    name: "MV Tritón",
    water_level: "55",
    status: "maintenance",
    longitude: "-66.9167",
    id: "69e84a951f8e3824e3e8d2c5",
    created_date: "2026-04-22T04:12:05.125000",
    updated_date: "2026-04-22T04:12:05.125000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  },
  {
    flag: "Argentina",
    fuel_level: "67",
    image_url: "",
    latitude: "-34.6037",
    capacity_tons: "48000",
    engine_hours: "19:00",
    engine_hours2:25130,
    type: "cargo",
    imo_number: "IMO9901234",
    current_route: "Buenos Aires → Santos",
    name: "MV Horizonte",
    water_level: "71",
    status: "navigating",
    longitude: "-58.3816",
    id: "69e84a951f8e3824e3e8d2c6",
    created_date: "2026-04-22T04:12:05.125000",
    updated_date: "2026-04-22T04:12:05.125000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  }
];