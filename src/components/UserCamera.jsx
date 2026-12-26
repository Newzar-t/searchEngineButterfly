import {
  PerspectiveCamera,
  /*   PresentationControls, */
  useHelper,
} from "@react-three/drei";
import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import useClickedButterfly from "./BiomeManager/SaveClickButterlfy";

import { OrbitControls } from "@react-three/drei";

export default function UserCamera() {
  const controls = useRef();
  const camera = useRef();
  const clickedButterfly = useClickedButterfly(
    (state) => state.clickedButterfly,
  );

  useEffect(() => {
    const targetPos = clickedButterfly.position;
    console.log(targetPos);
  }, [clickedButterfly]);

  useFrame(() => {});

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
