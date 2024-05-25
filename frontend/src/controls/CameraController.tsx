import { useFrame, useThree } from "@react-three/fiber";
import CameraState from "../state/CameraState";
import { useEffect, useRef, useState } from "react";
import SceneState from "../state/SceneState";
import { useControls } from "leva";
import { OrbitControls as OrbitControlsImpl } from 'three/addons/controls/OrbitControls.js'
import { useBounds } from "@react-three/drei";

const CameraController = () => {
  const { controls,  camera } = useThree();
  const cameraAttributes = CameraState((state) => state.cameraAttributes)
  const debugEnabled = SceneState((state) => state.debugEnabled)
  const controlsRef = useRef<OrbitControlsImpl | null>(null)
  const bounds = useBounds()
  const [{camPos, camTar, camRot}, setControls] = useControls(() => ({
    camPos: {
      value: [0,0,0],
      onChange: (value) => {
        camera.position.fromArray(value)
      }
    }, 
    camTar: {
      value: [0,0,0],
      onChange: (value) => {
        controlsRef.current?.target.fromArray(value)
      }
    },
    camRot: {
      value: [0,0,0],
      onChange: (value) => {
        camera.rotation.fromArray(value)
      }
    } 
    }))
  
  useEffect(() => {
    controlsRef.current = controls as OrbitControlsImpl
  }, [controls])

  useEffect(() => {
    console.log(cameraAttributes)
  },[cameraAttributes])

  useFrame(() => {
    if (debugEnabled && controlsRef.current) {
      setControls({camPos: camera.position.toArray(), camTar: controlsRef.current.target.toArray(), camRot: [camera.rotation.x, camera.rotation.y, camera.rotation.z]})
    }

  })

  useEffect(() => {printEm()}, [])

  const printEm = () => setTimeout(() => {
  // seems like bounds.to implemented up for the lookAt. Maybe this is the new way to set rotation while at the poles with orthographic
    console.log(camera, controls)
    printEm();
  }, 1000)
  // bounds.to()


  return <></>;
};

export default CameraController;
