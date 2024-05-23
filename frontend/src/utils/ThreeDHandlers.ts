import { ThreeEvent } from "@react-three/fiber";
import SelectedObjectState from "../state/SelectedObjectState";
import { selectableObjects } from "../data/selectableObjects";
import { Object3D } from "three";

export const handleObjectClick = (
  event: ThreeEvent<MouseEvent>,
  selectedObjectState: typeof SelectedObjectState
) => {
  event.stopPropagation();
  const newlySelectedObject = findFirstNamedAncestorGroup(event.object);
  if (selectableObjects[newlySelectedObject]) {
    const setSelectedObjectName =
      selectedObjectState.getState().setSelectedObjectName;
    setSelectedObjectName(newlySelectedObject);
  }
};

const findFirstNamedAncestorGroup = (object: Object3D): string => {
  if (!object.parent) return "";
  else if (object.parent.name.startsWith("office")) return object.parent.name;
  else return findFirstNamedAncestorGroup(object.parent);
};
