import "./App.css";
import { Canvas } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import useButterflys from "./components/Search/GetResults";
import Biome from "./components/BiomeManager/Biome";
import SearchEngine from "./components/Search/SearchEngine";
import UserCamera from "./components/UserCamera";
import SceneEnvironment from "./components/SceneEnvironnement/SceneEnvironment";
import Loading from "./components/OnScreen/Loading";
import ScreenDisplay from "./components/OnScreen/ScreenDisplay";

function App() {
  const cameraRef = useRef();
  const biomeRef = useRef();
  const loadingRef = useRef();
  const [loading, isLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      isLoading(false);
    }, 4000);
  }, [biomeRef]);

  return (
    <>
      {loading ? (
        <Loading ref={loadingRef} />
      ) : (
        <>
          <ScreenDisplay />
          <Canvas gl={{ antialias: true }}>
            <SceneEnvironment> </SceneEnvironment>
            <UserCamera ref={cameraRef}></UserCamera>
            <Biome ref={biomeRef} camera={cameraRef.current} />
          </Canvas>
        </>
      )}
    </>
  );
}

export default App;
