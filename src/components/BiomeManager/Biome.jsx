import Butterfly from "../ButterflyObject/Butterfly";
import trajectories from "../ButterflyObject/trajectory.js";
import BiomeManager from "./BiomeManager";
import { Model } from "../SceneEnvironnement/Forest";
import Grassfield from "../SceneEnvironnement/Grassfield";
import { useRef, useEffect, useState } from "react";
import useButterflys from "../Search/GetResults";
import useClickedButterfly from "./SaveClickButterlfy.jsx";
import gsap from "gsap";
import GetUserRequest from "../Search/GetUserRequest.jsx";

const familyParams = [
  { id: "Papilionidae", color: "#0084ff" },
  { id: "Pieridae", color: "#1eff00" },
  { id: "Nymphalidae", color: "#ffa600" },
  { id: "Lycaenidae", color: "#c900ae" },
  { id: "Riodinidae", color: "#0038d1" },
  { id: "Hesperiidae", color: "#00249b" },
  { id: "Saturniidae", color: "#f31000" },
  { id: "Sphingidae", color: "#b5eae4" },
  { id: "Erebidae", color: "#f7c6e6" },
  { id: "Geometridae", color: "#007a33" },
  { id: "Noctuidae", color: "#0c002e" },
  { id: "Lasiocampidae", color: "#da2c00" },
];

function ButterflyGenerator(camera) {
  const butterflyRef = useRef();
  const setClickedButterfly = useClickedButterfly(
    (state) => state.setClickedButterfly,
  );
  const [familyColor, setFamilyColor] = useState();

  const handleClick = (camera, event, butterflyID) => {
    event.stopPropagation();
    const target = event.intersections[0].eventObject;
    setClickedButterfly(target);
  };

  const butterflysRequested = useButterflys(
    (state) => state.butterflysRequested,
  );

  const family = GetUserRequest((state) => state.family);

  useEffect(() => {
    console.log(butterflysRequested);
    familyParams.map((value) => {
      if (value.id === family) {
        setFamilyColor(value.color);
        console.log("new color", familyColor);
      }
    });
  }, [butterflysRequested]);

  return (
    <group>
      {butterflysRequested.map((name, index) => (
        <Butterfly
          butterflyName={butterflysRequested[index].name}
          ref={butterflyRef}
          key={index}
          matColor={familyColor}
          handleClick={(event) => {
            handleClick(camera, event, butterflysRequested[index].name);
            console.log(family, familyColor);
          }}
          butterflyIndex={index}
        />
      ))}
    </group>
  );
}

function Biome({ camera, butterflyTargetCamera }) {
  const groundRef = useRef();
  const butterflyGeneratorRef = useRef();

  return (
    <>
      <BiomeManager></BiomeManager>
      <ButterflyGenerator ref={butterflyGeneratorRef} camera={camera} />
      <Grassfield ref={groundRef} />
      {/*       <Model></Model> */}
    </>
  );
}

export default Biome;
