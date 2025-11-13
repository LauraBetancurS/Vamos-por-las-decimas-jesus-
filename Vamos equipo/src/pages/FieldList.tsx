import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import { saveDigimons, addDigimon } from "../redux/slices/DigimonSlice";
import { getDigimons } from "../services/digimonfetch";
import { useNavigate } from "react-router-dom";

const FieldList = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const digimons = useSelector(
    (state: RootState) => state.digimonState.digimons
  );

  useEffect(() => {
    const fetchData = async () => {
      try {
        const cleanDigimons = await getDigimons();
        console.log("Clean Digimons fetched in FieldList:", cleanDigimons);
        dispatch(saveDigimons(cleanDigimons));
      } catch (error) {
        console.log("Error obteniendo Digimon:", error);
      }
    };

    if (digimons.length === 0) fetchData();
  }, [dispatch, digimons.length]);

  useEffect(() => {
    console.log("Estado actualizado de digimons en Redux:", digimons);
  }, [digimons]);

  return (
    <>
      <h1>El Fildd</h1>

      <button onClick={() => navigate("/dex")}>Go to Dex</button>

      <div>
        {digimons.map((digimon) => (
          <div key={digimon.id}>
            {digimon.image && <img src={digimon.image} alt={digimon.name} />}
            <h3>{digimon.name}</h3>
            <button onClick={() => dispatch(addDigimon(digimon))}>
              Capturalo
            </button>
          </div>
        ))}
      </div>
    </>
  );
};

export default FieldList;
