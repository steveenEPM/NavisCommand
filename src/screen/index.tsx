import Contianer1 from "../container/center.ctnr1"
import Contianer2 from "../container/center.ctnr2"
import Contianer3 from "../container/center.ctnr3"
import Contianer4 from "../container/center.ctnr4"
import ContainerNav from "../container/navegation"

import { dataAlerts } from "../data/Alert"
import { dataVessels } from "../data/vecel"

/**
 * 
 * Screen DashBoard
 */
export default function ScreenIndex() {


    const filterVessels = dataVessels.filter(e => e.current_route != "")

    return (
        <ContainerNav>
            <div className="containers center_comand">
                <div className="center_comand contianer" id="container1">
                    <Contianer1 data={dataVessels} />
                </div>
                <div className="center_comand container" id="container2">
                    <Contianer2 alerts={dataAlerts} />
                </div>
                <div className="center_comand container" id="container3">
                    <Contianer3 data={filterVessels} />
                </div>
                 <div className="center_comand container" id="container4">
                    <Contianer4 data={dataVessels} />
                </div>
            </div>
        </ContainerNav>
    )
}