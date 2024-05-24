import { ThreeEvent } from "@react-three/fiber";
import SelectedObjectState from "../state/SelectedObjectState";
import { selectableObjects } from "../data/selectableObjects";
import { Object3D } from "three";
import CameraState from "../state/CameraState";

export const handleObjectClick = (
  event: ThreeEvent<MouseEvent>,
) => {
  event.stopPropagation();
  const newlySelectedObject = findFirstNamedAncestorGroup(event.object);
  if (selectableObjects[newlySelectedObject]) {
    const setSelectedObjectName =
    SelectedObjectState.getState().setSelectedObjectName;
    setSelectedObjectName(newlySelectedObject);
    const setCameraAttributes = CameraState.getState().setCameraAttributes
    setCameraAttributes(selectableObjects[newlySelectedObject])
  }
};

const findFirstNamedAncestorGroup = (object: Object3D): string => {
  if (!object.parent) return "";
  else if (object.parent.name.startsWith("office")) return object.parent.name;
  else return findFirstNamedAncestorGroup(object.parent);
};
