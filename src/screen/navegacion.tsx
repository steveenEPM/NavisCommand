import Container1 from "../container/ngcn.ctnr1";
import Container2 from "../container/ngcn.ctnr2";

import { dataVessels } from "../data/vecel";
import { dataVoyages } from "../data/Voyage.";
import ContainerNav from "../container/navegation";

export default function ScreenNavegacion() {



    return (
        <ContainerNav>
            <div className="navegacion containers">
                <div className="maintenance container" id="container1">
                    <Container1 data={dataVessels} />
                </div>
                <div className="maintenance container" id="container2">
                    <Container2 data={dataVoyages} />
                </div>
            </div>
        </ContainerNav>
    )
}