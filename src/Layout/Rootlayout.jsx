import { NavLink, Outlet } from "react-router-dom"
import "./Rootlayout.css"

const Rootlayout = () =>{
    return(
        <>
            <nav >
                <NavLink to="/"><span>🌍</span>Home</NavLink>
                <NavLink to="/spacecrafts"><span>🚀</span>Spacecrafts</NavLink>
                <NavLink to="/planets"><span>🪐</span>Planets</NavLink>
            </nav>
        
        <main>
            <Outlet />
        </main>
    </>
    )
    
}
export default Rootlayout;