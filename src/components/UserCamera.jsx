import {
  PerspectiveCamera,
  /*   PresentationControls, */
  useHelper,
} from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import useClickedButterfly from "./BiomeManager/SaveClickButterlfy";
import * as THREE from "three";
import { OrbitControls } from "@react-three/drei";
import gsap from "gsap";

const unfocus = (cam, condition, event) => {
  if (event.code === "KeyF") {
    console.log("press f");
    condition;
    return;
  }
};

const setInitialLook = (cam) => {
  cam.current.lookAt(0, 0, 0);
  cam.current.zoom = 1;
  return;
};

function makeCameraFollowTarget(cam, currentLookAt) {
  cam.current.zoom = (currentLookAt.position.z - cam.current.position.z) / 2;
  cam.current.lookAt(currentLookAt.position);
}

export default function UserCamera() {
  const controls = useRef();
  const camera = useRef();
  const clickedButterfly = useClickedButterfly(
    (state) => state.clickedButterfly,
  );
  const isClicked = useClickedButterfly((state) => state.isClicked);

  const resetButterfly = useClickedButterfly((state) => state.resetButterfly);

  useEffect(() => {
    window.addEventListener("keyup", (event) =>
      unfocus(camera, resetButterfly(), event),
    );
  }, []);

  useFrame(({ clock }) => {
    if (isClicked === true) {
      makeCameraFollowTarget(camera, clickedButterfly);
    } else {
      setInitialLook(camera);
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
