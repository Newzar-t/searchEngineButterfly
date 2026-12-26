import Butterfly from "../ButterflyObject/Butterfly";
import trajectories from "../ButterflyObject/trajectory.js";
import BiomeManager from "./BiomeManager";
import { Model } from "../SceneEnvironnement/Forest";
import Grassfield from "../SceneEnvironnement/Grassfield";
import { useRef, useEffect } from "react";
import useButterflys from "../Search/GetResults";
import useClickedButterfly from "./SaveClickButterlfy.jsx";

function ButterflyGenerator(camera) {
  const butterflyRef = useRef();
  const clickedButterfly = useClickedButterfly(
    (state) => state.clickedButterfly,
  );
  const setClickedButterfly = useClickedButterfly(
    (state) => state.setClickedButterfly,
  );

  const handleClick = (camera, event, butterflyID) => {
    event.stopPropagation();
    const target = event.intersections[0].eventObject;
    if (target.isObject3D === true) {
      butterflyID = target.butterflyName;
      setClickedButterfly(target);
      console.log(clickedButterfly);
    }
  };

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
          butterflyName={butterflysRequested[index].name}
          ref={butterflyRef}
          key={index}
          handleClick={(event) => {
            event.defaultPrevented = true;
            handleClick(camera, event, butterflysRequested[index].name);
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
