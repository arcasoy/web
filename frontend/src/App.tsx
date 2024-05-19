//Import packages
import {
  Bounds,
  OrbitControls,
  ScrollControls,
  Stage,
} from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";

import "./App.css";
import OfficeModel from "./components/Office";
import CameraController from "./controls/CameraController";
import WoodenBall from "./components/WoodenBall";

function App() {
  return (
    <div className="App">
      <Suspense fallback={null}>
        <Canvas>
          <color attach={"background"} args={["skyblue"]} />
          <OrbitControls enablePan={false} />
          <ScrollControls pages={20}>
            <Stage>
              <OfficeModel />
              <WoodenBall />
              <CameraController />
            </Stage>
          </ScrollControls>
          <ambientLight intensity={1} />
        </Canvas>
      </Suspense>
    </div>
  );
}

export default App;
