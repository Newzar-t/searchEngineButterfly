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

import { easing } from "maath";

export default function UserCamera() {
  const target = new THREE.Object3D();
  target.position.set(0, 0, 0);

  const [isButterflyChanged, setisButterflyChanged] = useState(false);
  const [butterflyPos, setButterflyPos] = useState([]);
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
  const resetButterfly = useClickedButterfly((state) => state.resetButterfly);

  useEffect(() => {
    console.log(isClicked, isFocus);
    setIsFocus(true);
    if (isFocus === true && clickedButterfly !== null) {
      console.log("switch between butterflys");
      setisButterflyChanged(true);
    }

    window.addEventListener("keyup", (event) => {
      event.preventDefault();
      event.stopPropagation();
      setIsFocus(false);
      setisButterflyChanged(false);
    });
  }, [clickedButterfly]);

  useEffect(() => {
    setIsFocus(false);
    setisButterflyChanged(false);
    resetButterfly();
    return;
  }, [butterflysRequested]);

  useFrame((state, delta) => {
    const step = 0.1;
    if (clickedButterfly !== null && isButterflyChanged === false) {
      target.position.copy(clickedButterfly.position);

      controls.current.enabled = false;
      camera.current.lookAt(target.position);
      camera.current.zoom = (target.position.z - camera.current.position.z) / 2;
    }

    if (isButterflyChanged === true && isClicked === true) {
      console.log("new", clickedButterfly);
      setisButterflyChanged(false);
    }

    if (isClicked === false || isFocus === false) {
      camera.current.lookAt(0, 0, 0);
      camera.current.zoom = 1;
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
