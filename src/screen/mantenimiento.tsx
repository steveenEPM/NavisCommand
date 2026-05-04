import Container1 from "../container/mnto.ctnr1";
import Container2 from "../container/mntro.ctnr2";
import ContainerNav from "../container/navegation";
import { dataInventory } from "../data/InventoryItem";
import { dataMaintenanceTasks } from "../data/MaintenanceTask";
import { dataVessels } from "../data/vecel";


// Screen Mantenimiento
export default function ScreenMantenimiento() {

    return (
        <ContainerNav>
            <div className="maintenance containers">
                <div className="maintenance container" id="container1">
                    <Container1 maintenace={dataMaintenanceTasks} vessel={dataVessels} />
                </div>
                <div className="maintenance container" id="container2">
                    <Container2 maintenence={dataMaintenanceTasks} iventory={dataInventory} />
                </div>
            </div>
        </ContainerNav>
    )

}