import "./App.css";
import { Canvas } from "@react-three/fiber";
import useButterflys from "./components/Search/GetResults";
import Biome from "./components/BiomeManager/Biome";
import SearchEngine from "./components/Search/SearchEngine";
import UserCamera from "./components/UserCamera";
import SceneEnvironment from "./components/SceneEnvironnement/SceneEnvironment";

function App() {
  return (
    <>
      <SearchEngine />
      <Canvas gl={{ antialias: true }}>
        <SceneEnvironment> </SceneEnvironment>
        <UserCamera></UserCamera>
        <Biome />
      </Canvas>
    </>
  );
}

export default App;
