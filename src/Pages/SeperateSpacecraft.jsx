    const SeperateSpacecraft =({name, capacity, description, pictureUrl })=>{
        return(
            <div>
                <div>
                    <img src={pictureUrl} alt="SC picture" />
                    <h2>{name}</h2>
                    <h2>Capacity: {capacity}</h2>
                    <p>{description}</p>
                </div>
            </div>
        )
    }
    export default SeperateSpacecraft;