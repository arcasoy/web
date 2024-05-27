import { Group, Mesh } from "three";
import GroupLoader from "./GroupLoader";
import { memo } from "react";

interface IMeshLoader {
  meshData: Mesh;
}

const MeshLoader = memo(({ meshData }: IMeshLoader): React.JSX.Element => {
  return (
    <mesh
      position={meshData.position}
      quaternion={meshData.quaternion}
      scale={meshData.scale}
      geometry={meshData.geometry}
      material={meshData.material}
      name={meshData.name}
      frustumCulled={false}
    >
      {meshData.children &&
        meshData.children.length > 0 &&
        meshData.children.map((child, childIndex) => {
          if (child instanceof Group) {
            return <GroupLoader groupData={child} key={childIndex} />;
          } else if (child instanceof Mesh) {
            return <MeshLoader meshData={child} key={childIndex} />;
          }
        })}
    </mesh>
  );
});

export default MeshLoader;
