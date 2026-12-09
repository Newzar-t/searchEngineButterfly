import { Environment } from "@react-three/drei";
import * as THREE from "three";
import Grassfield from "./Grassfield";

function SetLights() {
  return <ambientLight position={[0, 10, 0]} color={0xffffff} intensity={5} />

}

export default function SceneEnvironment() {
  return (
    <>
      <SetLights />
      <fog attach="fog" args={["#cafaff", 70, 100]} />
      <Environment colorSpace="white" preset="sunset" />
    </>
  );
}
