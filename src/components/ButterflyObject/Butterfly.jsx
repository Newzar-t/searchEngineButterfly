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
  const movement = () => {
    let progression = Math.min(1 - ((time / 10) % 1));
    let position = path.current.getPointAt(progression);
    let t = path.current.getTangent(progression).normalize();
    obj.current.position.copy(position);
    obj.current.lookAt(position.clone().add(t));
  };
  movement();
}

export default function Butterfly({
  handleClick,
  butterflyIndex,
  butterflyName,
}) {
  const mixer = new THREE.AnimationMixer();
  const butterflyRef = useRef();
  const curveRef = useRef();
  const clickedButterfly = useClickedButterfly(
    (state) => state.clickedButterfly,
  );

  useFrame(({ clock }) => {
    const time = clock.elapsedTime;
    mixer.update((1 / 60) * 1.5);
    animateMovement(butterflyRef, curveRef, time);
  });

  useEffect(() => {
    wingMovement(butterflyRef, mixer);
  }, [clickedButterfly]);

  return (
    <>
      <ModelButterfly
        ref={butterflyRef}
        handleClick={handleClick}
        color="purple"
        emissive="blue"
        glow="ivory"
        amount={25}
        butterflyName={butterflyName}
      />
      <catmullRomCurve3
        ref={curveRef}
        points={trajectories[butterflyIndex]}
        closed={true}
        args={[{ color: 0xff0000 }]}
      ></catmullRomCurve3>
    </>
  );
}
