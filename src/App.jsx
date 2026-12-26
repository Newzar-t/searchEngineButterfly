import "./App.css";
import { Canvas } from "@react-three/fiber";
import { useRef } from "react";
import useButterflys from "./components/Search/GetResults";
import Biome from "./components/BiomeManager/Biome";
import SearchEngine from "./components/Search/SearchEngine";
import UserCamera from "./components/UserCamera";
import SceneEnvironment from "./components/SceneEnvironnement/SceneEnvironment";

function App() {
  const cameraRef = useRef();

  return (
    <>
      <SearchEngine />
      <Canvas gl={{ antialias: true }}>
        <SceneEnvironment> </SceneEnvironment>
        <UserCamera ref={cameraRef}></UserCamera>
        <Biome camera={cameraRef.current} />
      </Canvas>
    </>
  );
}

export default App;
