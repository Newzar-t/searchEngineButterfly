import { Environment } from "@react-three/drei";
import GetUserRequest from "../Search/GetUserRequest";
import { useState, useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";

const Europe = 0x78c0e0;
const Asia = 0x449dd1;
const Africa = 0x192bc2;
const NorthAmerica = 0x150578;
const SouthAmerica = 0x0e0e52;
const Oceania = 0x0a1045;

export default function SceneEnvironment() {
  const [requestPlace, setRequestPlace] = useState();

  const actualColor = useRef();

  const fogRef = useRef();

  const place = GetUserRequest((state) => state.place);
  const family = GetUserRequest((state) => state.family);
  const habitat = GetUserRequest((state) => state.habitat);

  useEffect(() => {
    actualColor.current.args = [0xffffff];
  }, []);

  useFrame(({ clock }) => {
    const time = clock.elapsedTime;
  });

  return (
    <>
      <color ref={actualColor} attach="background" args={["#084a70"]} />
      <fog ref={fogRef} attach="fog" color="#ff0000" near={5} far={100} />
      <ambientLight
        intensity={20}
        color="#ffd089"
        position={[0, 10, 0]}
        castShadow={true}
      />
      <directionalLight
        intensity={5}
        color={0xd6b8ff}
        position={[0, 3, 0]}
        castShadow={true}
      />
         <Environment
        preset="forest"
        background={false}
        environmentIntensity={1}
      /> 
    </>
  );
}
