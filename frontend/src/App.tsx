//Import packages
import { OrbitControls, Stage } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";

import "./App.css";
import OfficeModel from "./components/Office";
import CameraController from "./controls/CameraController";
import Ball from "./components/Ball";
import {
  EffectComposer,
  Outline,
  Selection,
} from "@react-three/postprocessing";

function App() {
  return (
    <div className="App">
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
              enablePan={false}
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
    </div>
  );
}

export default App;
