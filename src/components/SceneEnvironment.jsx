import { Environment } from "@react-three/drei";

export default function SceneEnvironment() {
  return (
    <Environment preset="sunset" background={false} environmentIntensity={1} />
  );
}
