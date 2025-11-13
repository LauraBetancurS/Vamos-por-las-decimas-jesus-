import { useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import { useNavigate } from "react-router-dom";

const Dex = () => {
  const navigate = useNavigate();

  const favorites = useSelector(
    (state: RootState) => state.digimonState.favorites
  );

  return (
    <>
      <h1>DEX</h1>
      <h1>tus digimones guardados</h1>

      <button onClick={() => navigate("/field")}>Go to Field</button>

      
        
        <div>
          {favorites.map((digimon) => (
            <div key={digimon.id}>
              {digimon.image && (
                <img src={digimon.image} alt={digimon.name} />
              )}
              <p>{digimon.name}</p>
            </div>
          ))}
        </div>
      
    </>
  );
};

export default Dex;
