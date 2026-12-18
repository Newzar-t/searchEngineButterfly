import {
  Billboard,
  EnvironmentMap,
  GradientTexture,
  Sparkles,
  useGLTF,
} from "@react-three/drei";
import * as THREE from "three";
import { LayerMaterial, Depth } from "lamina";

function Glow({ color, scale = 0.5, near = -2, far = 1.4 }) {
  return (
    <Billboard>
      <mesh visible={false}>
        <circleGeometry args={[2 * scale, 16]} />
        <LayerMaterial
          transparent
          depthWrite={false}
          blending={THREE.CustomBlending}
          blendEquation={THREE.AddEquation}
          blendDSt={THREE.DstAlphaFactor}
          blendSrc={THREE.SrcAlphaFactor}
        >
          <Depth
            colorA={color}
            colorB="black"
            alpha={1}
            near={near * scale}
            far={far * scale}
            mode="normal"
            origin={[0, 0, 0]}
          />
          <Depth
            colorA={color}
            colorB="black"
            alpha={0.5}
            mode="add"
            near={-40 * scale}
            far={far * 1.2 * scale}
            origin={[0, 0, 0]}
          />
          <Depth
            colorA={color}
            colorB="black"
            alpha={1}
            mode="add"
            near={-15 * scale}
            far={far * 0.7 * scale}
            origin={[0, 0, 0]}
          />
          <Depth
            colorA={color}
            colorB="black"
            alpha={1}
            mode="add"
            near={-10 * scale}
            far={far * 0.68 * scale}
            origin={[0, 0, 0]}
          />
        </LayerMaterial>
      </mesh>
    </Billboard>
  );
}

/* function ButterflyMat(color, emissive, size, amount, glow) {
  return (
    <meshPhysicalMaterial
      roughness={0}
      color={color}
      emissive={emissive || color}
      envMapIntensity={0.2}
      side={THREE.DoubleSide}
    >
      <Glow color={color || glow || emissive} near={-25} scale={size * 1.5} />
      <Sparkles count={amount} scale={size * 2} size={6} speed={0.4} />
    </meshPhysicalMaterial>
  );
} */

export default function ModelButterflyNight({
  size = 1,
  amount = 50,
  color = "white",
  glow,
  emissive,
  ...props
}) {
  const model = useGLTF("/src/assets/butterflymodels/papillon-nuit-1.glb");

  return (
    <group {...props} dispose={null} animations={model.animations}>
      <group name="Scene">
        <mesh
          name="body"
          castShadow
          receiveShadow
          geometry={model.nodes.body.geometry}
          material={model.nodes.body.material}
          position={[0.006, 0, 0]}
          rotation={[Math.PI / 2, -Math.PI / 2, 0]}
        />
        <mesh
          name="left_antenna"
          castShadow
          receiveShadow
          geometry={model.nodes.left_antenna.geometry}
          material={model.nodes.left_antenna.material}
          position={[-0.035, 0, 0.01]}
          rotation={[-Math.PI / 2, 0, Math.PI]}
        />
        <mesh
          name="left_wing"
          castShadow
          receiveShadow
          geometry={model.nodes.left_wing.geometry}
          material={model.nodes.left_wing.material}
          position={[0.006, 0, 0]}
          rotation={[0, 0, 0.059]}
        />
        <mesh
          name="right_antenna"
          castShadow
          receiveShadow
          geometry={model.nodes.right_antenna.geometry}
          material={model.nodes.right_antenna.material}
          position={[0.044, 0, 0.021]}
          rotation={[Math.PI / 2, 0, 0]}
        />
        <mesh
          name="right_wing"
          castShadow
          receiveShadow
          geometry={model.nodes.right_wing.geometry}
          material={model.nodes.right_wing.material}
          rotation={[-Math.PI / 2, -1.511, Math.PI]}
        />
      </group>
    </group>
  );
}

useGLTF.preload("/src/assets/butterflymodels/papillon-nuit-1.glb");
