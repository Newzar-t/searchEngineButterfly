import React, { useRef } from "react";
import { useGLTF } from "@react-three/drei";

export function Model(props) {
  const { nodes, materials } = useGLTF("/public/environmentModels/Foret.glb");
  return (
    <group position={[0, -1.4, 0]} {...props} dispose={null}>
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
      <group position={[7.74, 0.445, 2.375]} scale={1.925}>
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
      <group
        position={[-4.033, 0.542, 5.169]}
        rotation={[0, -0.823, 0]}
        scale={2.791}
      >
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
      <group position={[-9.768, 0.463, 1.761]} scale={1.925}>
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
      <group position={[-7.623, 1.436, -8.274]} scale={1.925}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle041.geometry}
          material={materials["haut_champi-1"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle041_1.geometry}
          material={materials["bas-champi"]}
        />
      </group>
      <group position={[10.277, 0.445, 0.602]} scale={1.925}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle045.geometry}
          material={materials["haut_champi-1"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle045_1.geometry}
          material={materials["bas-champi"]}
        />
      </group>
      <group position={[6.101, 0.463, 7.258]} scale={1.925}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle055.geometry}
          material={materials["haut_champi-1"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle055_1.geometry}
          material={materials["bas-champi"]}
        />
      </group>
      <group position={[-11.292, 0.463, -2.288]} scale={1.925}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle056.geometry}
          material={materials["haut_champi-1"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle056_1.geometry}
          material={materials["bas-champi"]}
        />
      </group>
      <group position={[-12.142, 0.463, -4.445]} scale={1.925}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle057.geometry}
          material={materials["haut_champi-1"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle057_1.geometry}
          material={materials["bas-champi"]}
        />
      </group>
      <group position={[5.459, 0.463, -3.327]} scale={1.925}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle058.geometry}
          material={materials["haut_champi-1"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle058_1.geometry}
          material={materials["bas-champi"]}
        />
      </group>
      <group position={[10.44, 0.463, -1.451]} scale={1.925}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle059.geometry}
          material={materials["haut_champi-1"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle059_1.geometry}
          material={materials["bas-champi"]}
        />
      </group>
      <group
        position={[5.712, 1.677, 8.83]}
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
        position={[2.977, 0.626, -7.272]}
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
      <group position={[5.968, 1.01, -6.781]} scale={1.7}>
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
      <group position={[2.915, 0.795, -9.463]} scale={1.7}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle043.geometry}
          material={materials["bas-champi"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle043_1.geometry}
          material={materials["haut-champi_2"]}
        />
      </group>
      <group
        position={[-3.482, 1.723, 7.742]}
        rotation={[0, -0.823, 0]}
        scale={2.758}
      >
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
      <group
        position={[-5.622, 1.035, 4.006]}
        rotation={[0, -0.823, 0]}
        scale={2.758}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle048.geometry}
          material={materials["bas-champi"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle048_1.geometry}
          material={materials["haut-champi_2"]}
        />
      </group>
      <group
        position={[-3.561, 0.71, -7.171]}
        rotation={[0, 0.769, 0]}
        scale={1.7}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle051.geometry}
          material={materials["bas-champi"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle051_1.geometry}
          material={materials["haut-champi_2"]}
        />
      </group>
      <group
        position={[10.275, -0.011, 5.599]}
        rotation={[Math.PI, -1.348, Math.PI]}
        scale={1.45}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle038.geometry}
          material={materials.Rocher}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle038_1.geometry}
          material={materials.Verdure}
        />
      </group>
      <group
        position={[3.164, -0.011, -9.084]}
        rotation={[0, -0.823, 0]}
        scale={1.45}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle042.geometry}
          material={materials.Rocher}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle042_1.geometry}
          material={materials.Verdure}
        />
      </group>
      <group
        position={[-1.155, -0.011, 9.383]}
        rotation={[0, -0.823, 0]}
        scale={1.45}
      >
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
        position={[-3.118, -0.096, -7.071]}
        rotation={[0, -0.054, 0]}
        scale={1.45}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle050.geometry}
          material={materials.Rocher}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle050_1.geometry}
          material={materials.Verdure}
        />
      </group>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Cube002.geometry}
        material={materials["haut_champi-1"]}
        position={[6.754, 0.081, 7.034]}
        rotation={[Math.PI, -0.381, Math.PI]}
        scale={0.059}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Cylinder001.geometry}
        material={materials["Tronc-sapin"]}
        position={[-3.135, 1.141, 7.622]}
        rotation={[-0.008, -0.783, -1.441]}
        scale={1.45}
      />
      <group
        position={[-1.543, 6.813, 13.998]}
        rotation={[-0.721, -0.683, 1.065]}
        scale={-0.412}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Quadsphere018.geometry}
          material={materials.Verdure}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Quadsphere018_1.geometry}
          material={materials["Tronc-sapin"]}
        />
      </group>
      <group
        position={[-10.456, 3.424, 7.354]}
        rotation={[-1.876, -1.004, -0.357]}
        scale={-0.206}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Quadsphere019.geometry}
          material={materials["Feuilles-sapin"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Quadsphere019_1.geometry}
          material={materials["Tronc-2"]}
        />
      </group>
      <group
        position={[4.095, 3.424, -8.224]}
        rotation={[-1.876, -1.004, -0.357]}
        scale={-0.206}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Quadsphere020.geometry}
          material={materials["Feuilles-sapin"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Quadsphere020_1.geometry}
          material={materials["Tronc-sapin"]}
        />
      </group>
      <group
        position={[6.801, 9.027, 7.143]}
        rotation={[-2.544, 0.429, -1.847]}
        scale={-0.547}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Quadsphere021.geometry}
          material={materials["Feuilles-sapin"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Quadsphere021_1.geometry}
          material={materials["Tronc-2"]}
        />
      </group>
      <group
        position={[-8.556, 8.357, -4.528]}
        rotation={[-0.721, -0.683, 1.065]}
        scale={-0.505}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Quadsphere022.geometry}
          material={materials.Verdure}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Quadsphere022_1.geometry}
          material={materials["Tronc-2"]}
        />
      </group>
      <group
        position={[5.45, 3.424, 11.074]}
        rotation={[-2.525, -0.485, -1.251]}
        scale={-0.206}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Quadsphere023.geometry}
          material={materials.Verdure}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Quadsphere023_1.geometry}
          material={materials["Tronc-2"]}
        />
      </group>
      <group
        position={[-10.345, 2.138, 8.432]}
        rotation={[-2.525, -0.485, -1.251]}
        scale={-0.128}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Quadsphere024.geometry}
          material={materials.Verdure}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Quadsphere024_1.geometry}
          material={materials["Tronc-2"]}
        />
      </group>
      <group
        position={[8.173, 5.917, 1.684]}
        rotation={[-0.996, 0.915, 2.457]}
        scale={-0.362}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Quadsphere025.geometry}
          material={materials.Verdure}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Quadsphere025_1.geometry}
          material={materials["Tronc-sapin"]}
        />
      </group>
      <group
        position={[-4.852, 5.006, -9.579]}
        rotation={[-0.721, -0.683, 1.065]}
        scale={-0.302}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Quadsphere026.geometry}
          material={materials.Verdure}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Quadsphere026_1.geometry}
          material={materials["Tronc-sapin"]}
        />
      </group>
      <group
        position={[-13.713, 9.027, 3.741]}
        rotation={[-2.595, 0.172, -1.675]}
        scale={-0.547}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Quadsphere027.geometry}
          material={materials["Feuilles-sapin"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Quadsphere027_1.geometry}
          material={materials["Tronc-sapin"]}
        />
      </group>
      <group
        position={[-1.119, 4.664, -6.475]}
        rotation={[-0.721, -0.683, 1.065]}
        scale={-0.282}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Quadsphere028.geometry}
          material={materials.Verdure}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Quadsphere028_1.geometry}
          material={materials["Tronc-2"]}
        />
      </group>
      <group
        position={[7.613, 3.424, 7.164]}
        rotation={[-1.876, -1.004, -0.357]}
        scale={-0.206}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Quadsphere029.geometry}
          material={materials["Feuilles-sapin"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Quadsphere029_1.geometry}
          material={materials["Tronc-sapin"]}
        />
      </group>
      <group
        position={[5.392, 4.394, -4.059]}
        rotation={[-2.545, 0.425, -1.844]}
        scale={-0.266}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Quadsphere030.geometry}
          material={materials["Feuilles-sapin"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Quadsphere030_1.geometry}
          material={materials["Tronc-sapin"]}
        />
      </group>
      <group
        position={[4.191, 4.26, 10.718]}
        rotation={[-1.888, 1.002, -2.77]}
        scale={-0.258}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Quadsphere031.geometry}
          material={materials["Feuilles-sapin"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Quadsphere031_1.geometry}
          material={materials["Tronc-sapin"]}
        />
      </group>
      <group
        position={[5.46, 6.813, -13.039]}
        rotation={[-1.888, 1.002, -2.77]}
        scale={-0.412}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Quadsphere017_1.geometry}
          material={materials["Feuilles-sapin"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Quadsphere017_2.geometry}
          material={materials["Tronc-2"]}
        />
      </group>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes["Rocher-1001"].geometry}
        material={materials.Rocher}
        position={[-5.389, 0.626, 3.835]}
        rotation={[Math.PI, -0.867, Math.PI]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes["Rocher-1002"].geometry}
        material={materials.Rocher}
        position={[-7.412, 0.626, -8.28]}
        rotation={[Math.PI, -0.867, Math.PI]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes["Rocher-2"].geometry}
        material={materials.Rocher}
        position={[5.441, 0.999, 8.574]}
        rotation={[-Math.PI, 1.361, -Math.PI]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes["Rocher-3"].geometry}
        material={materials.Rocher}
        position={[5.997, 0.616, -6.043]}
      />
      <group
        position={[-10.524, 1.463, 2.267]}
        rotation={[0, -0.959, 0]}
        scale={1.587}
      >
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
      <group
        position={[11.695, 3.128, -4.396]}
        rotation={[0, -0.959, 0]}
        scale={3.276}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle052.geometry}
          material={materials["Feuilles-sapin"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle052_1.geometry}
          material={materials["Tronc-2"]}
        />
      </group>
      <group
        position={[-0.558, 2.209, -13.745]}
        rotation={[0, -0.959, 0]}
        scale={2.29}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle053.geometry}
          material={materials["Feuilles-sapin"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle053_1.geometry}
          material={materials["Tronc-sapin"]}
        />
      </group>
      <group
        position={[1.302, 1.601, 8.123]}
        rotation={[0, -0.959, 0]}
        scale={1.688}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle054.geometry}
          material={materials["Feuilles-sapin"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle054_1.geometry}
          material={materials["Tronc-2"]}
        />
      </group>
      <group
        position={[-7.753, 0.875, 4.396]}
        rotation={[0, -0.959, 0]}
        scale={0.902}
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
      <group position={[10.856, 1.717, 4.591]} scale={[1.164, 1.746, 1.164]}>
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
      <group position={[7.475, 1.717, -8.025]} scale={[1.164, 1.746, 1.164]}>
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
      <group position={[-7.067, 1.717, 8.779]} scale={[1.164, 1.746, 1.164]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle039.geometry}
          material={materials["Tronc-2"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle039_1.geometry}
          material={materials["Feuilles-sapin"]}
        />
      </group>
      <group position={[-6.037, 1.717, -6.935]} scale={[1.164, 1.746, 1.164]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle040.geometry}
          material={materials["Tronc-sapin"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle040_1.geometry}
          material={materials["Feuilles-sapin"]}
        />
      </group>
      <group position={[10.327, 1.247, 1.279]} scale={[0.837, 1.256, 0.837]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle044.geometry}
          material={materials["Tronc-sapin"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle044_1.geometry}
          material={materials["Feuilles-sapin"]}
        />
      </group>
      <group position={[-13.051, 1.717, -3.651]} scale={[1.164, 1.746, 1.164]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle046.geometry}
          material={materials["Tronc-sapin"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Circle046_1.geometry}
          material={materials["Feuilles-sapin"]}
        />
      </group>
    </group>
  );
}

useGLTF.preload("/public/environmentModels/Foret.glb");
