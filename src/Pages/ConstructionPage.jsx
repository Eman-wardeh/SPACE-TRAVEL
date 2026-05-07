import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "./ConstructionPage.css";

const ConstructionPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [spacecraft, setSpacecraft] = useState({
    name: "",
    capacity: "",
    description: "",
  });

  
  const handleSubmit = (e) => {
    e.preventDefault();

    // Show loading animation
    setLoading(true);

    const formData = new FormData(e.target);

    const submission = {
      name: formData.get("name"),
      capacity: formData.get("capacity"),
      description: formData.get("description"),
      pictureUrl: formData.get("pictureUrl"),
    };

    // Optional: small delay to simulate saving/loading
    setTimeout(() => {
      setLoading(false);
      navigate("/spacecrafts/reviewpage", { state: submission });
    }, 500);
  };

  const backBtn = () => {
    navigate(-1);
  };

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


  

  // 1️⃣ Load data from localStorage on first render
  useEffect(() => {
    const saved = localStorage.getItem("spacecraft");
    if (saved) {
      setSpacecraft(JSON.parse(saved));
    }
  }, []);

  // 2️⃣ Save data to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("spacecraft", JSON.stringify(spacecraft));
  }, [spacecraft]);

  // 3️⃣ Update state on input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setSpacecraft((prev) => ({
      ...prev,
      [name]: value,
    }));
  };


  return (
    <div className="cons-Page">
      <button className="back-Btn" onClick={backBtn}>Back</button>

      <div className="form-container">
        <form onSubmit={handleSubmit}>
          <input type="text" name="name" onChange={handleChange} placeholder="SC Name" required />
          <br />
          <input type="number" name="capacity" onChange={handleChange} placeholder="Capacity" required />
          <br />
          <textarea name="description" onChange={handleChange} placeholder="Description" required />
          <br />
          <input type="url" name="pictureUrl" placeholder="Picture URL" required />
          <br />
          <button type="submit">Build Spacecraft</button>
        </form>
      </div>
    </div>
  );
};

export default ConstructionPage;
