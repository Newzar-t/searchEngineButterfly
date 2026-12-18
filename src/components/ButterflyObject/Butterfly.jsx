import ModelButterfly from "./Models/ModelButterflyDay";
import ModelButterflyNight from "./Models/ModelButterflyNight";
import trajectories from "./trajectory";
import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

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

export default function Butterfly() {
  const mixer = new THREE.AnimationMixer();
  const butterflyRef = useRef();
  const trajectoryRef = useRef();

  useFrame(({ clock }) => {
    const time = clock.elapsedTime;
    mixer.update(1 / 60);
    animateMovement(butterflyRef, trajectoryRef, time);
  });

  useEffect(() => {
    wingMovement(butterflyRef, mixer);
  }, []);

  const handleClick = (event) => {
    const obj = event.target;
  };

  return (
    <>
      <ModelButterflyNight
        ref={butterflyRef}
        handleClick={handleClick}
        color="purple"
        emissive="blue"
        glow="ivory"
        amount={25}
      />
      <catmullRomCurve3
        ref={trajectoryRef}
        points={trajectories[getRandomInt(trajectories.length)]}
        closed={true}
        args={[{ color: 0xff0000 }]}
      ></catmullRomCurve3>
    </>
  );
}
