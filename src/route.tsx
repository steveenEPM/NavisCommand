import { createBrowserRouter, RouterProvider } from "react-router-dom"
import ScreenIndex from "./screen/index"
import ScreenMaintenance from "./screen/mantenimiento"
import ScreenRoutes from "./screen/navegacion"
import ScreenOperations from "./screen/operations"


export default function Routes() {
    const router = createBrowserRouter([
        {
            path: "/",
            element: <ScreenIndex />
        },
        {
            path: "/maintenance",
            element: <ScreenMaintenance />
        },
        {
            path: "/routes",
            element: <ScreenRoutes />
        },
        {
            path: "/operations",
            element: <ScreenOperations />
        }
    ])

    return <RouterProvider router={router} />
}