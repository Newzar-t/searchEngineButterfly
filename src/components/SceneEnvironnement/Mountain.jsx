import React, { useRef } from "react";
import { useGLTF } from "@react-three/drei";

export function Model(props) {
  const { nodes, materials } = useGLTF(
    "./src/assets/environmentModels/Montagne.glb",
  );
  return (
    <group position={[0, -1.3, 0]} {...props} dispose={null}>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes["Champi-1"].geometry}
        material={nodes["Champi-1"].material}
        position={[8.57, 4.091, 0.964]}
        scale={0.031}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes["Champi-1001"].geometry}
        material={nodes["Champi-1001"].material}
        position={[9.314, 4.019, -1.362]}
        scale={0.031}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes["Champi-1002"].geometry}
        material={nodes["Champi-1002"].material}
        position={[5.446, 0.392, -1.887]}
        scale={0.031}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes["Champi-2"].geometry}
        material={nodes["Champi-2"].material}
        position={[3.829, 1.326, -4.71]}
        scale={0.031}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes["Champi-3"].geometry}
        material={nodes["Champi-3"].material}
        position={[-6.831, 1.649, -0.419]}
        scale={0.032}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Circle001.geometry}
        material={nodes.Circle001.material}
        position={[9.219, -0.272, 0]}
        scale={3.349}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Cylinder.geometry}
        material={nodes.Cylinder.material}
        position={[-2.562, 2.644, -8.075]}
        rotation={[-Math.PI, 0.984, -Math.PI]}
        scale={[1.322, 2.644, 2.644]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes["Rocher-1"].geometry}
        material={nodes["Rocher-1"].material}
        position={[-8.518, 0.999, 2.808]}
        scale={0.627}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes["Rocher-1001"].geometry}
        material={nodes["Rocher-1001"].material}
        position={[0.685, 0.626, 11.168]}
        rotation={[0, -1.452, 0]}
        scale={0.627}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes["Rocher-2"].geometry}
        material={nodes["Rocher-2"].material}
        position={[-6.524, 0.999, -0.631]}
        scale={0.646}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes["Rocher-3"].geometry}
        material={nodes["Rocher-3"].material}
        position={[4.164, 1.012, -3.476]}
        scale={0.637}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes["sapin-1"].geometry}
        material={nodes["sapin-1"].material}
        position={[-10.524, 1.463, 2.267]}
        rotation={[0, -0.959, 0]}
        scale={1.266}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes["sapin-1001"].geometry}
        material={nodes["sapin-1001"].material}
        position={[11.852, 2.473, -1.17]}
        rotation={[0, -0.959, 0]}
        scale={0.634}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes["sapin-1002"].geometry}
        material={nodes["sapin-1002"].material}
        position={[-0.145, 1.171, -10.685]}
        rotation={[0, -0.297, 0]}
        scale={0.977}
      />
      <group position={[-9.502, 1.063, -0.304]} scale={[1.712, 1.141, 1.712]}>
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
      <mesh
        castShadow
        receiveShadow
        geometry={nodes["sapin-2001"].geometry}
        material={nodes["sapin-2001"].material}
        position={[-2.85, 0.867, 11.75]}
        scale={[1.988, 1.325, 1.988]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes["sol-1"].geometry}
        material={nodes["sol-1"].material}
        position={[-8.458, 0.334, 0.192]}
        scale={4.504}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes["sol-2"].geometry}
        material={nodes["sol-2"].material}
        position={[7.213, 0.334, -1.399]}
        rotation={[Math.PI, -0.306, Math.PI]}
        scale={4.504}
      />
    </group>
  );
}

useGLTF.preload("/Montagne.glb");
