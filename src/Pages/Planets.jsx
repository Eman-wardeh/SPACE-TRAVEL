import React from "react";
import { use } from "react";
import { useState, useEffect } from "react";
import SpaceTravelMockApi from "../services/SpaceTravelMockApi";
import SpaceTravelApi from "../services/SpaceTravelApi.js";
import "./Planets.css"
import { useNavigate } from "react-router-dom";


const Planets = () =>{
    const navigate = useNavigate();
    const [planets, setPlanets] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(()=>{
        const fetchPlanets = async() =>{
            const response = await SpaceTravelMockApi.getPlanets();
            setPlanets(response.data);
            setLoading(false);
        };
        fetchPlanets();
    }
    , [] );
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
const handleSendSpacecraft = async({spacecraftId, targetPlanetId}) =>{
    await SpaceTravelApi.sendSpacecraftToPlanet({spacecraftId, targetPlanetId});
    navigate("/planets");
}

    return(
        <div>
            {planets.map((planet) =>(
                <div className="planet" key={planet.id}>
                    <button onClick={()=>handleSendSpacecraft({spacecraftId: 1, targetPlanetId: planet.id})} className="planet-container">
                        <img  src={planet.pictureUrl} alt={planet.name} />
                        <h2>{planet.name}</h2>
                        <h2>{planet.currentPopulation}</h2>
                     
                    </button>
                    
                </div>
            ))}
            <div>
                
            </div>
        </div>
    )
}
export default Planets;