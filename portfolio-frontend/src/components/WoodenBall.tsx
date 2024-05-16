import { Float, Sphere } from "@react-three/drei";
import { Vector2 } from "three";
import { useLoader } from "@react-three/fiber";
import { TextureLoader } from "three";
import { EXRLoader } from "three/examples/jsm/loaders/EXRLoader.js";
import { shaderMaterial } from "@react-three/drei";
import { ShaderMaterial } from "three";
import { WireframeMaterialShaders } from "@react-three/drei/materials/WireframeMaterial";
import { testFragment } from "../shaders/testFragment";
import { testVertex } from "../shaders/testVertex";

const WoodenBall = () => {
  const [diffMap, aoMap] = useLoader(TextureLoader, [
    "./textures/wood_table_worn_1k_textures/wood_table_worn_diff_1k.jpg",
    "./textures/wood_table_worn_1k_textures/wood_table_worn_ao_1k.jpg",
  ]);

  const [normalMap, roughnessMap] = useLoader(EXRLoader, [
    "./textures/wood_table_worn_1k_textures/wood_table_worn_nor_gl_1k.exr",
    "./textures/wood_table_worn_1k_textures/wood_table_worn_rough_1k.exr",
  ]);

  const sphereRadius = 0.025;

  const uniforms = {
    radius: { value: sphereRadius },
    thickness: { value: 0.5 },
  };

  return (
    <Sphere
      args={[sphereRadius, 64, 64]}
      rotation={[0, Math.PI / 8, Math.PI / 2]}
      // position={[0.5, 0, -0.2]}
    >
      {/* <meshPhysicalMaterial
        map={diffMap}
        normalMap={normalMap}
        normalScale={new Vector2(1000, 1000)}
        roughnessMap={roughnessMap}
        roughness={1}
        aoMap={aoMap}
      /> */}
      <shaderMaterial
        vertexShader={testVertex}
        fragmentShader={testFragment}
        uniforms={uniforms}
      />
    </Sphere>
  );
};

export default WoodenBall;
