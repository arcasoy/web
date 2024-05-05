import { Canvas } from "@react-three/fiber";
import { OrbitControls, Sphere } from "@react-three/drei";

export const NewFolio = (): React.JSX.Element => {
  return (
    <div>
      <Canvas orthographic={true}>
        <OrbitControls />
        <Sphere />
      </Canvas>
    </div>
  );
};
