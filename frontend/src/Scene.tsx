import { Canvas } from "@react-three/fiber"
import { Selection } from "@react-three/postprocessing"
import React, { Suspense, useEffect } from "react"
import { EffectComposer, Outline } from "@react-three/postprocessing"
import OfficeModel from "./components/Office";
import CameraController from "./controls/CameraController";
import Ball from "./components/Ball";
import { OrbitControls, Stage } from "@react-three/drei";
import { useSearchParams } from "react-router-dom";
import SceneState from "./state/SceneState";
import CameraState, { defaultCameraAttributes } from "./state/CameraState";
import { VscArrowCircleLeft } from "react-icons/vsc";
import SelectedObjectState from "./state/SelectedObjectState";
import { Leva } from "leva";

const Scene = (): React.JSX.Element  => { 
  const debugEnabled = SceneState((state) => state.debugEnabled)
  const selectedObjectName = SelectedObjectState((state) => state.selectedObjectName)
  const setSelectedObjectName = SelectedObjectState((state) => state.setSelectedObjectName)
  const cameraAttributes = CameraState((state) => state.cameraAttributes)
  const setCameraAttributes = CameraState((state) => state.setCameraAttributes)
  const setDebugEnabled = SceneState((state) => state.setDebugEnabled)
  const [searchParams] = useSearchParams();

  useEffect(() => {
    setDebugEnabled(searchParams.has('debug'))
  }, [searchParams, setDebugEnabled])

  const handleBackClick = (e:React.MouseEvent<SVGElement, MouseEvent>) => {
    e.stopPropagation();
    setCameraAttributes(defaultCameraAttributes)
    setSelectedObjectName('')
  }

  return(
  <>
  <Suspense fallback={null}>
    <Canvas
      gl={{
        powerPreference: "high-performance",
        alpha: false,
        antialias: false,
        stencil: false,
        depth: false,
        autoClear: false,
      }}
    >
      <Selection enabled={!cameraAttributes}>
        <EffectComposer autoClear={false}>
          <Outline
            blur
            pulseSpeed={0.25}
            visibleEdgeColor={0x0fffff}
            edgeStrength={5}
            xRay={false}
          />
        </EffectComposer>
        <color attach={"background"} args={["skyblue"]} />
        <OrbitControls
          enabled={!(cameraAttributes)}
          // enablePan={false}
          minPolarAngle={0}
          maxPolarAngle={Math.PI / 1.9}
          makeDefault
        />
        <Stage>
          <OfficeModel />
          <Ball />
          <CameraController />
        </Stage>
        <ambientLight intensity={1} />
      </Selection>
    </Canvas>
  </Suspense>
  <Leva hidden={!debugEnabled}/>
  {selectedObjectName && <VscArrowCircleLeft onClick={(e) => handleBackClick(e)} style={{position:'absolute', left: "1em", top: "1em", height: '4em', width: '4em', color: '#ffffff', cursor: "pointer"}}/>}
  </>
  )
}

export default Scene