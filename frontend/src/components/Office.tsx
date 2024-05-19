import { useGLTF } from "@react-three/drei";
``;
const OfficeModel = () => {
  const { scene } = useGLTF("./office.glb");

  console.log(scene);

  // @ts-expect-error since globalScene isn't part of the default type of window
  window.globalScene = scene;

  return <primitive object={scene} />;
};

export default OfficeModel;
