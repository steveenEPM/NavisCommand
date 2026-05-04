import Container1 from "../container/ortns.ctnr1";
import Container2 from "../container/ortns.ctnr2";
import { dataVessels } from "../data/vecel";
import { dataCrew } from "../data/CrewMember";
import { dataVoyages } from "../data/Voyage.";
import ContainerNav from "../container/navegation";


export default function ScreenOperations() {

    return (
        <>
            <ContainerNav>
                <div className="operations containers">
                    <div className="operations container" id="container1">
                        <Container1 dataMember={dataCrew} dataVessel={dataVessels.filter(e => e.status === "navigating")} />
                    </div>
                    <div className="operations container" id="container2">
                        <Container2 data={dataVoyages} />
                    </div>
                </div>
            </ContainerNav>
        </>
    )
}