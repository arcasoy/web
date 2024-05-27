import { ThreeEvent } from "@react-three/fiber";
import SelectedObjectState from "../state/SelectedObjectState";
import { selectableObjects } from "../data/selectableObjects";
import { Euler, MathUtils, Object3D, Vector3 } from "three";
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

export const dampV3 = (v: Vector3, t: Vector3, lambda: number, delta: number) => {
  const vOut = new Vector3(MathUtils.damp(v.x, t.x, lambda, delta), MathUtils.damp(v.y, t.y, lambda, delta), MathUtils.damp(v.z, t.z, lambda, delta));
  return vOut;
};

export const dampEuler = (v: Euler, t: Euler, lambda: number, delta: number) => {
  const eulerOut = new Euler(MathUtils.damp(v.x, t.x, lambda, delta), MathUtils.damp(v.y, t.y, lambda, delta), MathUtils.damp(v.z, t.z, lambda, delta))
  return eulerOut;
};

export const equalsXYZ = (a: Vector3 | Euler, b: Vector3 | Euler, eps: number) => {
  if (a.x === b.x && a.y === b.y && a.z === b.z) {
    return true;
  }
  // console.log(a, b)
  return Math.abs(a.x - b.x) < eps && Math.abs(a.y - b.y) < eps && Math.abs(a.z - b.z) < eps;
};

// export const equalsEuler = (a: Euler, b: Euler, eps: number):boolean => {
//   if (a.x === b.x )
// }
