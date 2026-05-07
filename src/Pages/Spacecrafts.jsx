import { NavLink, Outlet, useNavigate } from "react-router-dom";
import SpaceTravelApi from "../services/SpaceTravelApi"
import { useState, useEffect } from "react"

const Spacecrafts = () => {
    //SpaceTravelApi is not an array, so we cannot do SpaceTravelApi.getSpacecrafts().map()
    //i need to use useState and useEffect to fetch the data first
    //SpaceTravelApi is a class, not data, we need to get the data from the class methods and turn it to an array
    //getSpacecrafts() is async
    //so we need to use useState and useEffect to handle the async data fetching
    const navigate = useNavigate();
    const [spacecrafts, setSpacecrafts] = useState([]);
    const [loading, setLoading] = useState (true);
    
    useEffect(() =>{
        const fetchSpacecrafts = async () =>{
            const response = await SpaceTravelApi.getSpacecrafts();
            if (!response.isError){
                setSpacecrafts(response.data);
            }
            setLoading(false);
        };
        fetchSpacecrafts()
        , [] }
    );
     if (loading) {
        return (
            <div className="loading">
            <span>Loading</span>
            <span className="dots">
                <i>.</i><i>.</i><i>.</i><i>.</i><i>.</i>
            </span>
            </div>
        );
    }
    const destroyClick = async(id) =>{
        const response = await SpaceTravelApi.destroySpacecraftById({id});
        if (!response.isError){ //if the response is not an error
            const updatedSpacecrafts = spacecrafts.filter((spacecraft) => spacecraft.id !== id); //filter out the destroyed spacecraft
            setSpacecrafts (updatedSpacecrafts);
            setLoading(true);
        }
    }
    const changePge = () =>{
        navigate("/spacecrafts/ConstructionPage");
        setLoading(true);
    }
    return (
        <div>
            
            <main>
                    <button onClick={changePge}>Build Spacecraft</button>
                    
            
                <div>
                    {spacecrafts.map((Spacecraft) =>(
                        <div key={Spacecraft.id}>
                            <h2>{Spacecraft.name}</h2>
                            <img src={Spacecraft.pictureUrl} alt={Spacecraft.name} width="200"/>
                            <h2>Capacity: {Spacecraft.capacity}</h2>
                            <p>{Spacecraft.description}</p>
                            <button onClick={() => destroyClick(Spacecraft.id)}>Destroy Spacecraft</button>
                        </div>
                    ))}
                </div>
                <div>
                    <Outlet/>
                </div>
            </main>
        </div>
    )
}
export default Spacecrafts;
