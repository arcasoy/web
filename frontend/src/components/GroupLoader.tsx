import { Group, Mesh } from "three";
import MeshLoader from "./MeshLoader";
import { Select } from "@react-three/postprocessing";
import { selectableObjects } from "../data/selectableObjects";
import WebPage from "./WebPage";
import { handleObjectClick } from "../utils/ThreeDHandlers";
import { memo } from "react";
import SelectedObjectState from "../state/SelectedObjectState";
interface IGroupLoader {
  groupData: Group;
}

const GroupLoader = memo(({ groupData }: IGroupLoader): React.JSX.Element => {
  const selectedObjectName = SelectedObjectState((state) => state. selectedObjectName)

  return (
    <Select
      enabled={Boolean(
        selectableObjects[groupData.name] 
      )}
    >
      <group
        position={groupData.position}
        quaternion={groupData.quaternion}
        scale={groupData.scale}
        name={groupData.name}
        onClick={(e) => handleObjectClick(e)}
        frustumCulled={false}
      >
        {groupData.children &&
          groupData.children.length > 0 &&
          groupData.children.map((child, childIndex) => {
            if (child instanceof Group) {
              return <GroupLoader groupData={child} key={childIndex} />;
            } else if (child instanceof Mesh) {
              return <MeshLoader meshData={child} key={childIndex} />;
            }
          })}
        {/* Conditional Children */}
        {groupData.name === "office_workplace_34_27_inch_screen" && selectedObjectName === "office_workplace_34_27_inch_screen" && <WebPage />}
      </group>
    </Select>
  );
});

export default GroupLoader;
