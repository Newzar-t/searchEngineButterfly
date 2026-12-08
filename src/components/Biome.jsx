/* eslint-disable no-useless-assignment */
import Ground from "./Ground";
import Butterfly from "./ButterflyObject/Butterfly";
import Grassfield from "./Grassfield";
import { useEffect, useRef } from "react";

/* function ButterflyGenerator() {
  for (let i = 0; i < results; i++) {
    return <Butterfly />;
  }
} */

function Biome() {
  const groundRef = useRef();

  useEffect(() => {
    console.log(groundRef.current.geometry.attributes);
  });

  return (
    <>
      <Butterfly />
      <Butterfly />
      <Butterfly />
      <Butterfly />
      <Butterfly />
      <Butterfly />
      <Butterfly />
      <Butterfly />
      <Butterfly />
      <Butterfly />

      <Grassfield ref={groundRef} />
    </>
  );
}

export default Biome;
