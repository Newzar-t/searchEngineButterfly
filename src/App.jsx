import "./App.css";
import { Canvas } from "@react-three/fiber";
import Biome from "./components/Biome";
import SearchEngine from "./components/SearchEngine";
import UserCamera from "./components/UserCamera";
import SceneEnvironment from "./components/SceneEnvironment";
import Grassfield from "./components/Grassfield";
import { useEffect, useRef } from "react";

function App() {
  const groundRef = useRef();

  useEffect(() => {
    console.log(groundRef);
  }, []);

  return (
    <>
      <SearchEngine />
      <Canvas color="#fffffff">
        <UserCamera></UserCamera>
        {/*         <ambientLight intensity={6} color={0xffffff} />
        <Biome /> <SceneEnvironment /> */}
        <Grassfield ref={groundRef} />
      </Canvas>
    </>
  );
}

export default App;
