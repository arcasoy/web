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

const Scene = (): React.JSX.Element  => {
  const setDebugEnabled = SceneState((state) => state.setDebugEnabled)
  const [searchParams] = useSearchParams();

  useEffect(() => {
    setDebugEnabled(searchParams.has('debug'))
  }, [searchParams, setDebugEnabled])

  return(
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
      <Selection>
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
  )
}

export default Scene