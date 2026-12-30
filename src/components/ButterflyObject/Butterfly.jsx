import ModelButterfly from "./Models/ModelButterflyDay";
import ModelButterflyNight from "./Models/ModelButterflyNight";
import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import trajectories from "./trajectory";
import useClickedButterfly from "../BiomeManager/SaveClickButterlfy";

function wingMovement(obj, mixer) {
  const animClips = [...obj.current.animations];
  animClips.forEach((clip) => {
    const action = mixer.clipAction(clip, obj.current);
    action.play();
  });
}

function animateMovement(obj, path, time) {
  let progression = Math.min(1 - ((time / 10) % 1));
  let position = path.current.getPointAt(progression);
  let t = path.current.getTangent(progression).normalize();
  obj.current.position.copy(position);
  obj.current.lookAt(position.clone().add(t));
}

export default function Butterfly({
  handleClick,
  butterflyIndex,
  butterflyName,
  matColor,
}) {
  const mixer = new THREE.AnimationMixer();
  const butterflyRef = useRef();
  const curveRef = useRef();


  useFrame(({ clock }) => {
    const time = clock.elapsedTime;
    mixer.update((1 / 60) * 1.5);
    wingMovement(butterflyRef, mixer);
    animateMovement(butterflyRef, curveRef, time);
  });

  return (
    <>
      <ModelButterfly
        ref={butterflyRef}
        handleClick={handleClick}
        color={matColor}
        emissive="black"
        glow="black"
        amount={25}
        butterflyName={butterflyName}
      />
      <catmullRomCurve3
        ref={curveRef}
        points={trajectories[butterflyIndex]}
        closed={true}
        args={["#ffffff00"]}
      ></catmullRomCurve3>
    </>
  );
}
