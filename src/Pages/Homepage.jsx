import "./Homepage.css";
import { useState, useEffect } from "react";


const Homepage = () => {
    const[loading, setLoading] = useState(true);

    useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500); // 1.5 seconds

    return () => clearTimeout(timer);
  }, []);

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
    return (
        <div className="homepage">
            <div className="header">
                <h1>Space Travel: Expanding Harlzons Beyond Earth</h1>

            </div>
            
                <section>
                    <h3><span>🖼️</span>Journey into the Future</h3>
                    <div>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum facilis aspernatur minus voluptatem incidunt, 
                            odit dicta necessitatibus aliquam neque suscipit sunt quo quibusdam voluptates, adipisci minima illo iste 
                            officiis tempora?</p>
                    </div>
                </section>
                
                <section>
                    <h3><span>🌍</span>From neglect to Innovation</h3>
                    <div>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum facilis aspernatur minus voluptatem incidunt, 
                            odit dicta necessitatibus aliquam neque suscipit sunt quo quibusdam voluptates, adipisci minima illo iste 
                            officiis tempora?</p>
                    </div>
                </section>
                <section>
                    <h3><span>🚀</span>Enter space travel: where dreams take flight</h3>
                    <div>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum facilis aspernatur minus voluptatem incidunt, 
                            odit dicta necessitatibus aliquam neque suscipit sunt quo quibusdam voluptates, adipisci minima illo iste 
                            officiis tempora?</p>
                    </div>
                </section>
                <section>
                    <h3><span>🛠️ </span>Engineer, explorer, leaders</h3>
                    <div>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum facilis aspernatur minus voluptatem incidunt, 
                            odit dicta necessitatibus aliquam neque suscipit sunt quo quibusdam voluptates, adipisci minima illo iste 
                            officiis tempora?</p>
                    </div>
                </section>
                <section>
                    <h3><span>🍀</span>A universe of possibilites awaits</h3>
                    <div>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum facilis aspernatur minus voluptatem incidunt, 
                            odit dicta necessitatibus aliquam neque suscipit sunt quo quibusdam voluptates, adipisci minima illo iste 
                            officiis tempora?</p>
                    </div>
                </section>
            
        </div>
    )
}
export default Homepage;