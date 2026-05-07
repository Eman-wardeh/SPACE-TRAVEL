import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import "./ReviewPage.css"
import SpaceTravelApi from "../services/SpaceTravelApi.js";

const ReviewPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  // Redirect if no data
  useEffect(() => {
    if (!state) {
      navigate("/spacecrafts/construction");
    }
  }, [state, navigate]);

  if (!state) return null;
  const handleDestroy = async () => {
    await SpaceTravelApi.destroySpacecraftById({id: state.id});
    navigate("/spacecrafts");
  }

  return (
    <div className="review-page">
        <div>
            <img src={state.pictureUrl} alt={state.name} width="200" />
        </div>
        <div>
            <p><strong>Name:</strong> {state.name}</p>
            <p><strong>Capacity:</strong> {state.capacity}</p>
        </div>
        <div>
            <button onClick={handleDestroy}>Destroy</button>
        </div>
      
    </div>
  );
};

export default ReviewPage;
