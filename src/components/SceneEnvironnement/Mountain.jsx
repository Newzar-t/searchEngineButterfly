import React, { useRef } from "react";
import { useGLTF } from "@react-three/drei";

export function Model(props) {
  const { nodes, materials } = useGLTF(
    "/public/environmentModels/Montagne.glb",
  );
  return (
    <group position={[0, -1.2, 0]} {...props} dispose={null}>
      <group position={[-4.523, 0.5, -2.075]} scale={1.925}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle010.geometry}
          material={materials["haut_champi-1"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle010_1.geometry}
          material={materials["bas-champi"]}
        />
      </group>
      <group position={[5.446, 0.463, -1.887]} scale={1.925}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle016.geometry}
          material={materials["haut_champi-1"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle016_1.geometry}
          material={materials["bas-champi"]}
        />
      </group>
      <group position={[3.598, 0.463, 4.719]} scale={1.925}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle013.geometry}
          material={materials["haut_champi-1"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle013_1.geometry}
          material={materials["bas-champi"]}
        />
      </group>
      <group position={[-3.413, 0.463, 6.371]} scale={1.925}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle018.geometry}
          material={materials["haut_champi-1"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle018_1.geometry}
          material={materials["bas-champi"]}
        />
      </group>
      <group position={[-8.023, 0.463, 1.164]} scale={1.925}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle022.geometry}
          material={materials["haut_champi-1"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle022_1.geometry}
          material={materials["bas-champi"]}
        />
      </group>
      <group position={[-0.431, 0.463, 3.531]} scale={1.925}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle023.geometry}
          material={materials["haut_champi-1"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle023_1.geometry}
          material={materials["bas-champi"]}
        />
      </group>
      <group
        position={[0.205, 1.641, 2.918]}
        rotation={[-Math.PI, 1.36, -Math.PI]}
        scale={1.507}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle003_1.geometry}
          material={materials["Tronc-sapin"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle003_2.geometry}
          material={materials["bas-champi"]}
        />
      </group>
      <group
        position={[-4.336, 0.626, -4.138]}
        rotation={[-Math.PI, 1.36, -Math.PI]}
        scale={1.507}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle021.geometry}
          material={materials["Tronc-sapin"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle021_1.geometry}
          material={materials["bas-champi"]}
        />
      </group>
      <group position={[8.57, 4.415, 0.964]} scale={2.018}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle004_1.geometry}
          material={materials["bas-champi"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle004_2.geometry}
          material={materials["haut_champi-1"]}
        />
      </group>
      <group position={[7.757, 0.774, 4.555]} scale={2.083}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle033.geometry}
          material={materials["bas-champi"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle033_1.geometry}
          material={materials["haut_champi-1"]}
        />
      </group>
      <group position={[9.636, 4.265, -1.545]} scale={1.922}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle005_1.geometry}
          material={materials["bas-champi"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle005_2.geometry}
          material={materials["haut-champi_2"]}
        />
      </group>
      <group position={[-1.345, 1.01, -3.646]} scale={1.7}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle025.geometry}
          material={materials["bas-champi"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle025_1.geometry}
          material={materials["haut-champi_2"]}
        />
      </group>
      <group position={[7.272, 3.629, -0.711]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle028.geometry}
          material={materials["bas-champi"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle028_1.geometry}
          material={materials["haut-champi_2"]}
        />
      </group>
      <group position={[5.728, 2.238, 5.313]} scale={1.902}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle032.geometry}
          material={materials["bas-champi"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle032_1.geometry}
          material={materials["haut-champi_2"]}
        />
      </group>
      <group position={[-2.156, 1.278, 7.04]} scale={1.902}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle019.geometry}
          material={materials["bas-champi"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle019_1.geometry}
          material={materials["haut-champi_2"]}
        />
      </group>
      <group position={[-7.448, 1.77, -2.065]} scale={1.7}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle020.geometry}
          material={materials["bas-champi"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle020_1.geometry}
          material={materials["haut-champi_2"]}
        />
      </group>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Circle001.geometry}
        material={materials.Rocher}
        position={[9.219, -0.007, 0]}
      />
      <group position={[4.194, 0.016, 5.868]} scale={2.123}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle029.geometry}
          material={materials.Rocher}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle029_1.geometry}
          material={materials.Verdure}
        />
      </group>
      <group position={[-0.235, 0.081, 6.632]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle031.geometry}
          material={materials.Rocher}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle031_1.geometry}
          material={materials.Verdure}
        />
      </group>
      <group
        position={[-6.14, 0.016, -3.567]}
        rotation={[Math.PI, -0.497, Math.PI]}
        scale={2.123}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle034.geometry}
          material={materials.Rocher}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle034_1.geometry}
          material={materials.Verdure}
        />
      </group>
      <group
        position={[4.379, 1.326, -4.199]}
        rotation={[0, 0.784, 0]}
        scale={0.858}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle036.geometry}
          material={materials["Boutons-fleurs"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle036_1.geometry}
          material={materials.Fil}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle036_2.geometry}
          material={materials["Tronc-sapin"]}
        />
      </group>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Cube002.geometry}
        material={materials["haut_champi-1"]}
        position={[5.211, 0.081, 1.832]}
        rotation={[Math.PI, -0.784, Math.PI]}
        scale={0.059}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Cylinder.geometry}
        material={materials.Rocher}
        position={[1.426, 2.644, -9.282]}
        rotation={[-Math.PI, 0.984, -Math.PI]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Cylinder001.geometry}
        material={materials["Tronc-sapin"]}
        position={[-2.054, 0.876, 6.808]}
        rotation={[-0.006, 0.04, -1.435]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.rocher.geometry}
        material={materials.Rocher}
        position={[-4.366, 0.543, 9.924]}
        scale={0.518}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes["Rocher-1"].geometry}
        material={materials.Rocher}
        position={[-8.518, 0.999, 2.808]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes["Rocher-1001"].geometry}
        material={materials.Rocher}
        position={[0.685, 0.626, 11.168]}
        rotation={[0, -1.452, 0]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes["Rocher-2"].geometry}
        material={materials.Rocher}
        position={[-0.067, 0.999, 2.662]}
        rotation={[-Math.PI, 1.361, -Math.PI]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes["Rocher-3"].geometry}
        material={materials.Rocher}
        position={[-1.316, 0.616, -2.909]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.rocher001.geometry}
        material={materials.Verdure}
        position={[7.157, 3.757, -0.194]}
        rotation={[0, 0, 0.596]}
        scale={0.187}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.rocher002.geometry}
        material={materials.Verdure}
        position={[6.801, 2.172, -0.22]}
        rotation={[-1.868, 0.236, -2.546]}
        scale={-0.187}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.rocher003.geometry}
        material={materials.Verdure}
        position={[6.159, 0.865, -0.48]}
        rotation={[2.581, 0.529, 1.298]}
        scale={0.187}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.rocher004.geometry}
        material={materials.Verdure}
        position={[6.507, 2.286, -0.687]}
        rotation={[1.06, -0.124, -1.901]}
        scale={-0.187}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.rocher005.geometry}
        material={materials.Verdure}
        position={[-4.046, 0.98, 9.399]}
        rotation={[-2.073, -0.61, -3.089]}
        scale={-0.137}
      />
      <group position={[-10.524, 1.463, 2.267]} rotation={[0, -0.959, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle011.geometry}
          material={materials["Feuilles-sapin"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle011_1.geometry}
          material={materials["Tronc-sapin"]}
        />
      </group>
      <group position={[11.852, 2.739, -1.17]} rotation={[0, -0.959, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle014.geometry}
          material={materials["Feuilles-sapin"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle014_1.geometry}
          material={materials["haut_champi-1"]}
        />
      </group>
      <group
        position={[3.843, 1.444, -11.892]}
        rotation={[0, -0.297, 0]}
        scale={1.334}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle017.geometry}
          material={materials["Feuilles-sapin"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle017_1.geometry}
          material={materials["Tronc-sapin"]}
        />
      </group>
      <group position={[5.609, 3.266, 8.835]} rotation={[0, -0.959, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle030.geometry}
          material={materials["Feuilles-sapin"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle030_1.geometry}
          material={materials["Tronc-sapin"]}
        />
      </group>
      <group position={[-9.482, 3.225, -6.87]} rotation={[0, -0.959, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle035.geometry}
          material={materials["Feuilles-sapin"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle035_1.geometry}
          material={materials["Tronc-sapin"]}
        />
      </group>
      <group
        position={[-6.418, 0.557, -0.846]}
        rotation={[0, -0.959, 0]}
        scale={0.444}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle002_1.geometry}
          material={materials["Feuilles-sapin"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle002_2.geometry}
          material={materials["Tronc-sapin"]}
        />
      </group>
      <group position={[-9.502, 0.876, 6.204]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle008.geometry}
          material={materials["Feuilles-sapin"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle008_1.geometry}
          material={materials["Tronc-sapin"]}
        />
      </group>
      <group position={[-2.85, 0.965, 11.75]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle015.geometry}
          material={materials["Tronc-sapin"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle015_1.geometry}
          material={materials["Feuilles-sapin"]}
        />
      </group>
      <group position={[10.065, 1.401, -5.237]} scale={[0.94, 1.41, 0.94]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle006.geometry}
          material={materials["Tronc-sapin"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle006_1.geometry}
          material={materials["Feuilles-sapin"]}
        />
      </group>
      <group
        position={[10.755, 0.965, -7.325]}
        rotation={[-Math.PI, 0.797, -Math.PI]}
        scale={[0.639, 0.959, 0.639]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle007.geometry}
          material={materials["Tronc-sapin"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle007_1.geometry}
          material={materials["Feuilles-sapin"]}
        />
      </group>
      <group position={[6.237, 0.965, -10.855]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle009.geometry}
          material={materials["Tronc-sapin"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle009_1.geometry}
          material={materials["Feuilles-sapin"]}
        />
      </group>
    </group>
  );
}

useGLTF.preload("/public/environmentModels/Montagne.glb");
