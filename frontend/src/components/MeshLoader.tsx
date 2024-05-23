import { Group, Mesh } from "three";
import GroupLoader from "./GroupLoader";

interface IMeshLoader {
  meshData: Mesh;
}

const MeshLoader = ({ meshData }: IMeshLoader): React.JSX.Element => {
  return (
    <mesh
      position={meshData.position}
      quaternion={meshData.quaternion}
      scale={meshData.scale}
      geometry={meshData.geometry}
      material={meshData.material}
      name={meshData.name}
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
};

export default MeshLoader;
