import { Sphere } from "@react-three/drei";
// import Float from drei to make the ball float
import { testFragment } from "../shaders/testFragment";
import { testVertex } from "../shaders/testVertex";
import { Select } from "@react-three/postprocessing";
import { selectableObjects } from "../data/selectableObjects";
import SelectedObjectState from "../state/SelectedObjectState";
import { handleObjectClick } from "../utils/ThreeDHandlers";

const Ball = () => {
  const selectedObjectName = SelectedObjectState(
    (state) => state.selectedObjectName
  );

  const sphereRadius = 0.025;

  const uniforms = {
    radius: { value: sphereRadius },
    thickness: { value: 0.5 },
  };

  return (
    <Select
      enabled={Boolean(
        selectableObjects["shader_sphere"] && !selectedObjectName
      )}
    >
      <Sphere
        args={[sphereRadius, 64, 64]}
        rotation={[0, Math.PI / 8, Math.PI / 2]}
        position={[0, 0.776, 0]}
        name="shader_sphere"
        onClick={(e) => handleObjectClick(e)}
      >
        <shaderMaterial
          vertexShader={testVertex}
          fragmentShader={testFragment}
          uniforms={uniforms}
        />
      </Sphere>
    </Select>
  );
};

export default Ball;
