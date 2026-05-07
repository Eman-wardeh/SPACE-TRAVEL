import { NavLink, Outlet } from "react-router-dom";
const SpacecraftLayout = () => {
    return(
        <>
            <body>
                <nav>
                    <NavLink to="spacecraftForm">Build Spacecraft</NavLink>
                </nav>
            </body>
            <section>
                <Outlet />
            </section>
        </>
        
    )
}
export default SpacecraftLayout;