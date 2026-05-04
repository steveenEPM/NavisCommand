import type { ReactNode } from "react";


import BarRight from "./barRight";
import BarTop from "./barTop";
import { useLocation } from "react-router-dom";

export default function ContainerNav({ children }: {
    children: ReactNode
}) {


    const location = useLocation();

    // location.pathname nos da algo como "/dashboard" o "/productos"
    const { pathname } = location

    const { title, content } = routesKey(pathname)

    return (
        <>
            <BarTop title={title} content={content} />

            <BarRight />
            <div style={{ marginLeft: "20vw", paddingTop: 30 }}>
                {children}
            </div>

        </>
    )
}

interface RouteData {
    title: string;
    content: string;
}

const routesKey = (str: string): RouteData => {
    if (str === "/maintenance") {
        return {
            title: "Gestión de Mantenimiento",
            content: "Control técnico de la flota"
        };
    }

    if (str === "/routes") {
        return {
            title: "Rutas y Navegación",
            content: "Monitoreo en tiempo real de la flota"
        };
    }

    if (str === "/operations") {
        return {
            title: "Administración de Operaciones",
            content: "Tripulación, carga y cumplimiento"
        };
    }



    return {
        title: "Administración de Operaciones",
        content: "Tripulación, carga y cumplimiento"
    };
};