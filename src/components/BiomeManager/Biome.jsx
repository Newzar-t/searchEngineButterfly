import Butterfly from "../ButterflyObject/Butterfly";
import trajectories from "../ButterflyObject/trajectory.js";
import BiomeManager from "./BiomeManager";
import { Model } from "../SceneEnvironnement/Mountain";
import Grassfield from "../SceneEnvironnement/Grassfield";
import { useRef, useEffect } from "react";
import useButterflys from "../Search/GetResults";

function ButterflyGenerator() {
  const butterflysRequested = useButterflys(
    (state) => state.butterflysRequested,
  );

  useEffect(() => {
    console.log(butterflysRequested);
  }, [butterflysRequested]);

  return (
    <group>
      {butterflysRequested.map((name, index) => (
        <Butterfly
          key={index}
          handleClick={() => console.log("click !")}
          butterflyIndex={index + 1}
        />
      ))}
    </group>
  );
}

function Biome() {
  const groundRef = useRef();
  const butterflyGeneratorRef = useRef();

  return (
    <>
      <BiomeManager></BiomeManager>
      <ButterflyGenerator ref={butterflyGeneratorRef} />
      <Grassfield ref={groundRef} />
      <Model></Model>
    </>
  );
}

export default Biome;
