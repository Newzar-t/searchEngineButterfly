import Butterfly from "../ButterflyObject/Butterfly";
import BiomeManager from "./BiomeManager";
import { Model } from "../SceneEnvironnement/Mountain";
import Grassfield from "../SceneEnvironnement/Grassfield";
import { results } from "../Search/GetResults";
import { useEffect, useRef, useState } from "react";

function ButterflyGenerator(props) {
  const data = props.data;
  return (
    <group>
      {data.map((value, key) => (
        <Butterfly key={key} />
      ))}
    </group>
  );
}

const testResults = [
  { obj: "1" },
  { obj: "2" },
  { obj: "1" },
  { obj: "3" },
  { obj: "3" },
  { obj: "3" },
];

function Biome(props) {
  const groundRef = useRef();
  const butterflyGeneratorRef = useRef();

  return (
    <>
      <BiomeManager></BiomeManager>
      <ButterflyGenerator ref={butterflyGeneratorRef} data={testResults} />
      <Grassfield ref={groundRef} />
      <Model></Model>
    </>
  );
}

export default Biome;
