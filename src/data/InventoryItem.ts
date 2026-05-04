export default interface InventoryItem {
  quantity: string;
  name: string;
  part_number: string;
  unit_cost: string;
  min_stock: string;
  location: string;
  category: string;
  vessel_name: string;
  id: string;
  created_date: string;
  updated_date: string;
  created_by_id: string;
  created_by: string;
  is_sample: string;
}

export const dataInventory: InventoryItem[] = [
  {
    quantity: "8",
    name: "Filtro de combustible CAT 1R-0750",
    part_number: "1R-0750",
    unit_cost: "45.5",
    min_stock: "4",
    location: "Bodega A-1",
    category: "engine",
    vessel_name: "General",
    id: "69e84a951f8e3824e3e8d2df",
    created_date: "2026-04-22T04:12:05.999000",
    updated_date: "2026-04-22T04:12:05.999000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  },
  {
    quantity: "2",
    name: "Bomba de agua Jabsco 29500",
    part_number: "29500-1001",
    unit_cost: "320",
    min_stock: "2",
    location: "Bodega B-3",
    category: "plumbing",
    vessel_name: "General",
    id: "69e84a951f8e3824e3e8d2e0",
    created_date: "2026-04-22T04:12:05.999000",
    updated_date: "2026-04-22T04:12:05.999000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  },
  {
    quantity: "6",
    name: "Correa de alternador",
    part_number: "ALT-7890",
    unit_cost: "28",
    min_stock: "3",
    location: "Bodega A-2",
    category: "electrical",
    vessel_name: "General",
    id: "69e84a951f8e3824e3e8d2e1",
    created_date: "2026-04-22T04:12:05.999000",
    updated_date: "2026-04-22T04:12:05.999000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  },
  {
    quantity: "15",
    name: "Ánodo de zinc para casco",
    part_number: "ZN-HULL-50",
    unit_cost: "18",
    min_stock: "10",
    location: "Bodega C-1",
    category: "hull",
    vessel_name: "General",
    id: "69e84a951f8e3824e3e8d2e2",
    created_date: "2026-04-22T04:12:05.999000",
    updated_date: "2026-04-22T04:12:05.999000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  },
  {
    quantity: "20",
    name: "Fusible marino 30A",
    part_number: "FUS-30A",
    unit_cost: "5.5",
    min_stock: "10",
    location: "Bodega A-3",
    category: "electrical",
    vessel_name: "General",
    id: "69e84a951f8e3824e3e8d2e3",
    created_date: "2026-04-22T04:12:05.999000",
    updated_date: "2026-04-22T04:12:05.999000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  },
  {
    quantity: "1",
    name: "Kit de reparación de hélice",
    part_number: "PROP-KIT-01",
    unit_cost: "890",
    min_stock: "2",
    location: "Bodega C-2",
    category: "hull",
    vessel_name: "General",
    id: "69e84a951f8e3824e3e8d2e4",
    created_date: "2026-04-22T04:12:05.999000",
    updated_date: "2026-04-22T04:12:05.999000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  },
  {
    quantity: "24",
    name: "Bengala de emergencia",
    part_number: "FLARE-RED-12",
    unit_cost: "15",
    min_stock: "12",
    location: "Bodega D-1",
    category: "safety",
    vessel_name: "General",
    id: "69e84a951f8e3824e3e8d2e5",
    created_date: "2026-04-22T04:12:05.999000",
    updated_date: "2026-04-22T04:12:05.999000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  },
  {
    quantity: "3",
    name: "Sensor de temperatura motor",
    part_number: "TEMP-SNS-04",
    unit_cost: "75",
    min_stock: "2",
    location: "Bodega A-1",
    category: "engine",
    vessel_name: "General",
    id: "69e84a951f8e3824e3e8d2e6",
    created_date: "2026-04-22T04:12:05.999000",
    updated_date: "2026-04-22T04:12:05.999000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  },
  {
    quantity: "5",
    name: "Válvula de mariposa DN50",
    part_number: "VLV-BUT-50",
    unit_cost: "140",
    min_stock: "3",
    location: "Bodega B-2",
    category: "plumbing",
    vessel_name: "General",
    id: "69e84a951f8e3824e3e8d2e7",
    created_date: "2026-04-22T04:12:05.999000",
    updated_date: "2026-04-22T04:12:05.999000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  },
  {
    quantity: "30",
    name: "Lámpara LED náutica 12V",
    part_number: "LED-NAV-12",
    unit_cost: "12",
    min_stock: "15",
    location: "Bodega A-3",
    category: "electrical",
    vessel_name: "General",
    id: "69e84a951f8e3824e3e8d2e8",
    created_date: "2026-04-22T04:12:05.999000",
    updated_date: "2026-04-22T04:12:05.999000",
    created_by_id: "69e847785f3b66e89d855dd8",
    created_by: "aguac745@gmail.com",
    is_sample: "false"
  }
];