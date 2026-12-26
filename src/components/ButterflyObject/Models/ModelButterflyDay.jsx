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

export default function ModelButterfly({
  size = 1,
  amount = 50,
  color = "white",
  glow,
  emissive,
  ...props
}) {
  const model = useGLTF("/public/butterflymodels/butterflyPrototype.glb");

  return (
    <group
      {...props}
      onClick={props.handleClick}
      name={props.butterflyName}
      animations={model.animations}
      rotateX={[Math.PI / 2]}
    >
      <mesh
        name="body"
        castShadow
        receiveShadow
        geometry={model.nodes.body.geometry}
        position={[0, 0, 0.056]}
        rotation={[Math.PI / 2, Math.PI / 2, 0]}
        scale={0.074}
      >
        <meshPhysicalMaterial
          side={THREE.DoubleSide}
          roughness={0.5}
          color={color}
        ></meshPhysicalMaterial>
      </mesh>

      <mesh
        name="leftWing"
        castShadow
        receiveShadow
        geometry={model.nodes.leftWing.geometry}
        rotation={[0, Math.PI / 2, -0.027]}
        scale={0.074}
      >
        <meshPhysicalMaterial
          side={THREE.DoubleSide}
          roughness={0.5}
          color={color}
        ></meshPhysicalMaterial>
      </mesh>
      <mesh
        name="rightWing"
        castShadow
        receiveShadow
        geometry={model.nodes.rightWing.geometry}
        rotation={[0, Math.PI / 2, 0.027]}
        scale={0.074}
      >
        <meshPhysicalMaterial
          side={THREE.DoubleSide}
          roughness={0.5}
          color={color}
        ></meshPhysicalMaterial>
      </mesh>
      <Glow color={color || glow || emissive} near={-25} scale={size * 1.2} />
      <Sparkles count={amount} scale={size * 2.05} size={6} speed={0.01} />
    </group>
  );
}

useGLTF.preload("/public/butterflymodels/butterflyPrototype.glb");
