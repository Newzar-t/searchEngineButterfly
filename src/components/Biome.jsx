import Butterfly from "./ButterflyObject/Butterfly";
import { Model } from "./SceneEnvironnement/Mountain";
import Grassfield from "./Grassfield";
import { results } from "./Search/GetResults";
import { useEffect, useRef } from "react";

function ButterflyGenerator(props) {
  for (let i = 0; i < 5; i++) {
    return <Butterfly />;
  }
}

function Biome() {
  const groundRef = useRef();
  const butterflyGeneratorRef = useRef();
  return (
    <>
      <ButterflyGenerator ref={butterflyGeneratorRef} />
      <Grassfield ref={groundRef} />
      <Model></Model>
    </>
  );
}

export default Biome;
