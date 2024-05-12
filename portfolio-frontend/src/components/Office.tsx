import { useGLTF } from "@react-three/drei";
``;
const OfficeModel = () => {
  const { scene } = useGLTF("./office.glb");

  return <primitive object={scene} position={[0, -0.776, 0]} />;
};

export default OfficeModel;
