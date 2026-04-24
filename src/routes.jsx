import {createRootRoute,createRoute,createRouter,Outlet,} from '@tanstack/react-router'
import Home from './Components/Home'
import Navbar from './Components/Navbar'
import CarParts from './Components/CarParts'
import Footer from './Components/Footer'

const RootRoute = createRootRoute({
    component: function RootLayout(){
        return(
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                minHeight: '100vh',
            }}>
                <Navbar />
                <main style={{ flex: '1' }}>
                    <Outlet />
                </main>
                <Footer />
            </div>
            
        )
    },
})

const indexRoute = createRoute({
    getParentRoute: () => RootRoute,
    path: '/',
    component: Home,
})

const repuestosRoute = createRoute({
    getParentRoute: () => RootRoute,
    path: '/repuestos',
    component: CarParts,
})

const routeTree = RootRoute.addChildren([indexRoute, repuestosRoute])

export const router = createRouter({
    routeTree,
})
