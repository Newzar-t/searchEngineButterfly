import gVertexShader from "/src/assets/environment/gVertexShader.glsl";
import gFragmentShader from "/src/assets/environment/gFragmentShader.glsl";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

export default function Grassfield(props) {
  const parameter = {
    count: 20000,
    areaWidth: 10,
    areaLength: 10,
    darknessRandomRange: [0.7, 1.0],
    heightRandomRange: [0.6, 1.0],
    speedRandomRange: [0.0, 1.0],
    strengthRandomRange: [0.1, 0.2],
    bladeThickness: 0.35,
    maxHeightFactor: 0.3,
    color: "#1b9c31",
  };

  const size = {
    width: window.innerWidth,
    height: window.innerHeight,
    pixelRatio: Math.min(window.devicePixelRatio, 5),
  };

  size.resolution = new THREE.Vector2(
    size.width * size.pixelRatio,
    size.height * size.pixelRatio,
  );

  const positions = new Float32Array(parameter.count * 3);
  const darknessRandomness = new Float32Array(parameter.count);
  const heightRandomness = new Float32Array(parameter.count);
  const speedRandomness = new Float32Array(parameter.count);
  const strengthRandomness = new Float32Array(parameter.count);

  for (let i = 0; i < parameter.count; i++) {
    const x = randomBetween(-parameter.areaWidth / 2, parameter.areaWidth / 2);

    const z = randomBetween(
      -parameter.areaLength / 2,
      parameter.areaLength / 2,
    );

    positions[i * 3] = x;
    positions[i * 3 + 1] = 0;
    positions[i * 3 + 2] = z;

    darknessRandomness[i] = randomBetween(
      parameter.darknessRandomRange[0],
      parameter.darknessRandomRange[1],
    );

    heightRandomness[i] = randomBetween(
      parameter.heightRandomRange[0],
      parameter.heightRandomRange[1],
    );

    speedRandomness[i] = randomBetween(
      parameter.speedRandomRange[0],
      parameter.speedRandomRange[1],
    );

    strengthRandomness[i] = randomBetween(
      parameter.strengthRandomRange[0],
      parameter.strengthRandomRange[1],
    );
  }

  const materialRef = useRef();

  useFrame((state) => {
    materialRef.current.uniforms.uTime.value += 0.05;
  });

  return (
    <>
      <points ref={props.ref} position={[0, -1, 0]}>
        <bufferGeometry attributes={{}}>
          <bufferAttribute
            name="positions"
            attach="attributes-position"
            args={[positions, 3]}
          />
          <bufferAttribute
            name="darknessRandomness"
            attach="attributes-darknessRandomness"
            args={[darknessRandomness, 1]}
          />
          <bufferAttribute
            name="heightRandomness"
            attach="attributes-heightRandomness"
            args={[heightRandomness, 1]}
          />
          <bufferAttribute
            name="speedRandomness"
            attach="attributes-speedRandomness"
            args={[speedRandomness, 1]}
          />
          <bufferAttribute
            name="strengthRandomness"
            attach="attributes-strengthRandomness"
            args={[strengthRandomness, 1]}
          />
        </bufferGeometry>
        <shaderMaterial
          ref={materialRef}
          uniforms={{
            uSize: { value: parameter.maxHeightFactor },
            uResolution: { value: size.resolution },
            uColor: { value: new THREE.Color(parameter.color) },
            uThickness: { value: parameter.bladeThickness },
            uTime: { value: 0 },
          }}
          vertexShader={gVertexShader}
          fragmentShader={gFragmentShader}
        />
      </points>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -2, 0]} scale={100}>
        <planeGeometry args={[1, 1, 32, 32]} />
        <meshBasicMaterial color={"#107510"} side={THREE.DoubleSide} />
      </mesh>
    </>
  );
}
