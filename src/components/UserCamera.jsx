import {
  PerspectiveCamera,
  /*   PresentationControls, */
  useHelper,
} from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import useClickedButterfly from "./BiomeManager/SaveClickButterlfy";
import useButterflys from "./Search/GetResults";
import * as THREE from "three";
import { OrbitControls } from "@react-three/drei";
import { Tween } from "@tweenjs/tween.js";
import gsap from "gsap";

function focusOnTarget(target, lastTarget, condition, cam) {
  const oldPos = {
    x: lastTarget.position.x,
    y: lastTarget.position.y,
    z: lastTarget.position.z,
  };

  if (condition) {
    gsap.fromTo(
      cam.current.lookAt,
      {
        x: oldPos.x,
        y: oldPos.y,
        z: oldPos.z,
      },
      {
        x: target.position.x,
        y: target.position.y,
        z: target.position.z,
      },
    );
  }
}

function makeCameraFollowTarget(cam, controls, currentLookAt) {
  controls.current.enabled = false;
  cam.current.lookAt(currentLookAt.position);
}

function switchTarget(lastTarget, newTarget) {}

export default function UserCamera() {
  const controls = useRef();
  const camera = useRef();
  const butterflysRequested = useButterflys(
    (state) => state.butterflysRequested,
  );
  const clickedButterfly = useClickedButterfly(
    (state) => state.clickedButterfly,
  );
  const isClicked = useClickedButterfly((state) => state.isClicked);
  const [isFocus, setIsFocus] = useState(false);
  const [focus, setFocus] = useState();
  const [newFocus, setNewFocus] = useState();
  const resetButterfly = useClickedButterfly((state) => state.resetButterfly);

  useEffect(() => {
    console.log(isClicked, isFocus);
    setIsFocus(true);
    setFocus(clickedButterfly);
    window.addEventListener("keyup", (event) => {
      event.preventDefault();
      event.stopPropagation();
      setIsFocus(false);
    });
  }, [clickedButterfly]);

  useEffect(() => {
    setIsFocus(false);
    resetButterfly();
    return;
  }, [butterflysRequested]);

  useFrame(({ clock }) => {
    if (isClicked === true) {
      makeCameraFollowTarget(camera, controls, clickedButterfly);
    }
    if (isClicked === false || isFocus === false) {
      camera.current.lookAt(0, 0, 0);
      controls.current.enabled = true;
      return;
    }
  });

  return (
    <PerspectiveCamera
      makeDefault
      ref={camera}
      fov={120}
      aspect={window.innerWidth / window.innerHeight}
      near={0.5}
      far={40}
      position={[0, 0.5, 0]}
    >
      <OrbitControls
        ref={controls}
        enableZoom={false}
        minPolarAngle={Math.PI / 6}
      />
    </PerspectiveCamera>
  );
}
