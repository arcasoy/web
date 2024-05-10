//Import packages
import {
  OrbitControls,
  PerspectiveCamera,
  Sphere,
  useGLTF,
} from "@react-three/drei";
import { Canvas, useLoader } from "@react-three/fiber";
import { TextureLoader } from "three/src/loaders/TextureLoader.js";
import { EXRLoader } from "three/examples/jsm/loaders/EXRLoader.js";
import { Vector2 } from "three";

import "./App.css";

function App() {
  const [diffMap, aoMap] = useLoader(TextureLoader, [
    "./textures/wood_table_worn_1k_textures/wood_table_worn_diff_1k.jpg",
    "./textures/wood_table_worn_1k_textures/wood_table_worn_ao_1k.jpg",
  ]);

  const [normalMap, roughnessMap] = useLoader(EXRLoader, [
    "./textures/wood_table_worn_1k_textures/wood_table_worn_nor_gl_1k.exr",
    "./textures/wood_table_worn_1k_textures/wood_table_worn_rough_1k.exr",
  ]);

  const { scene } = useGLTF("./office.glb");

  return (
    <div className="App">
      <Canvas>
        <PerspectiveCamera />
        <OrbitControls />
        <primitive object={scene} />
        <Sphere args={[0.025, 64, 64]} rotation={[0, Math.PI / 8, Math.PI / 2]}>
          <meshPhysicalMaterial
            map={diffMap}
            normalMap={normalMap}
            normalScale={new Vector2(1000, 1000)}
            roughnessMap={roughnessMap}
            roughness={1}
            aoMap={aoMap}
          />
        </Sphere>
        <ambientLight intensity={1} />
      </Canvas>
    </div>
  );
}

export default App;
