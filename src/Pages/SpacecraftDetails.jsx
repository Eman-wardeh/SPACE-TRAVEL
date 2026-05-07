import { useParams, useNavigate, NavLink } from "react-router-dom"
import { useState, useEffect } from "react"
import SpaceTravelApi from "../services/SpaceTravelApi"
import SeperateSpacecraft from "./SeperateSpacecraft"

const SpacecraftDetails = () => {
    const {id} = useParams();
    const navigate = useNavigate();
    const [spacecrafts, setSpacecrafts] = useState(null);
    const [loading, setLoading] = useState(false);
    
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

    useEffect(async() =>{
        const loadSpacecraft = async() =>{
            const response = await SpaceTravelApi.getSpacecraftById({id});
        setSpacecrafts(response.data);
        setLoading(true);
        }
        loadSpacecraft();
    }, [id]);

    const handleDestroy = async() =>{
        const response = await SpaceTravelApi.destroySpacecraftById({id});
        if (!response.isError){
            navigate("spacecrafts");
        }
        setLoading(true);
    }
    return ( 
        <div>
            {spacecrafts.map((spacecraft) =>(
                <div key={spacecraft.id}>
  <NavLink to={`/spacecrafts/spacecraftdetails/${spacecraft.id}`}>
    <img
      src={spacecraft.pictureUrl}
      alt={spacecraft.name}
    />
  </NavLink>

  <h2>{spacecraft.name}</h2>
  <h2>Capacity: {spacecraft.capacity}</h2>

  <button onClick={() => handleDestroy(spacecraft.id)}>
    Destroy
  </button>
</div>

            ))}
        </div>
    )
}
export default SpacecraftDetails;