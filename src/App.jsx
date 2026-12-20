import "./App.css";
import { Canvas } from "@react-three/fiber";
import useButterflys from "./components/Search/GetResults";
import Biome from "./components/BiomeManager/Biome";
import SearchEngine from "./components/Search/SearchEngine";
import UserCamera from "./components/UserCamera";
import SceneEnvironment from "./components/SceneEnvironnement/SceneEnvironment";

function App() {
  const butterflysInfos = useButterflys((state) => state.butterflysInfos);
  console.log(butterflysInfos);
  return (
    <>
      <SearchEngine />
      <Canvas gl={{ antialias: true }}>
        <color attach="background" args={[0x73b2ff]} />
        <fog attach="fog" color="#ffffff" near={3} far={50} />
        <ambientLight intensity={6} color="#ffffff" position={[0, 5, 0]} />
        <directionalLight intensity={5} color={0xd6b8ff} position={[0, 3, 0]} />
        <SceneEnvironment> </SceneEnvironment>
        <UserCamera></UserCamera>
        <Biome />
      </Canvas>
    </>
  );
}

export default App;
