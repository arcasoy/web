import { useGLTF } from "@react-three/drei";
import GroupLoader from "./GroupLoader";
import { Group, Mesh } from "three";
import MeshLoader from "./MeshLoader";
import { memo } from "react";

const OfficeModel = memo(() => {
  const { scene } = useGLTF("./office.glb");

  console.log(scene);

  // @ts-expect-error since globalScene isn't part of the default type of window
  window.globalScene = scene;

  return (
    <>
      {scene instanceof Group && <GroupLoader groupData={scene} />}
      {scene instanceof Mesh && <MeshLoader meshData={scene} />}
    </>
  );
});

export default OfficeModel;
