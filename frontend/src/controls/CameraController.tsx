import { useFrame, useThree } from "@react-three/fiber";
import CameraState, { defaultCameraAttributes } from "../state/CameraState";
import { useEffect, useRef, useState } from "react";
import SceneState from "../state/SceneState";
import { useControls } from "leva";
import { OrbitControls as OrbitControlsImpl } from 'three/addons/controls/OrbitControls.js'
import { dampEuler, dampV3, equalsXYZ } from "../utils/ThreeDHandlers";
import SelectedObjectState from "../state/SelectedObjectState";

const CameraController = () => {
  const { controls, camera, setEvents } = useThree();
  const selectedObjectName = SelectedObjectState((state) => state.selectedObjectName)
  const cameraAttributes = CameraState((state) => state.cameraAttributes)
  const setCameraAttributes = CameraState((state) => state.setCameraAttributes)
  const debugEnabled = SceneState((state) => state.debugEnabled)
  const controlsRef = useRef<OrbitControlsImpl | null>(null)
  const [cameraNeedsUpdate, setCameraNeedsUpdate] = useState<boolean>(false)
  const [, setControls] = useControls(() => ({
    camPos: {
      value: defaultCameraAttributes.position.toArray(),
      onChange: (value) => {
        camera.position.fromArray(value)
      }
    }, 
    camTar: {
      value: defaultCameraAttributes.target.toArray(),
      onChange: (value) => {
        controlsRef.current?.target.fromArray(value)
      }
    },
    camRot: {
      value: [defaultCameraAttributes.rotation.x, defaultCameraAttributes.rotation.y, defaultCameraAttributes.rotation.z],
      onChange: (value) => {
        camera.rotation.fromArray(value)
      }
    } 
    }))
  
  useEffect(() => {
    if (controls) {
      controlsRef.current = controls as OrbitControlsImpl
    }
  }, [controls])

  useEffect(() => {
    if (cameraAttributes) {
      setEvents({enabled: false});
      setCameraNeedsUpdate(true);
    }
  }, [cameraAttributes])

  useFrame((clock, delta) => {
    if (debugEnabled && controlsRef.current) {
      setControls({camPos: camera.position.toArray(), camTar: controlsRef.current.target.toArray(), camRot: [camera.rotation.x, camera.rotation.y, camera.rotation.z]})
    }
    if (cameraNeedsUpdate && cameraAttributes && controlsRef.current) {
      const lambda = 6
      const newPosition = dampV3(camera.position, cameraAttributes.position, lambda, delta)
      const newTarget = dampV3(controlsRef.current.target, cameraAttributes.target, lambda, delta)
      const newRotation = dampEuler(camera.rotation, cameraAttributes.rotation, lambda, delta)
      camera.position.copy(newPosition)
      controlsRef.current.target.copy(newTarget)
      camera.setRotationFromEuler(newRotation)

      if (!equalsXYZ(camera.position, cameraAttributes.position, 0.00001)) {
        console.log('pos');
        return
      }
      if (!equalsXYZ(controlsRef.current.target, cameraAttributes.target, 0.00001)) {
        console.log('tar');
        return
      }
      if (!equalsXYZ(camera.rotation, cameraAttributes.rotation, 0.00001)) {
        console.log('rot');
        return
      }

      setCameraNeedsUpdate(false);
      setEvents({enabled: true});
      if (!selectedObjectName) {
        setCameraAttributes(null)
      }
    }
  })

  useEffect(() => {setTimeout(() => printEm(), 3000)}, [])

  const printEm = () => setTimeout(() => {
    console.log(camera, controlsRef.current)
    printEm();
  }, 1000)


  return <></>;
};

export default CameraController;
