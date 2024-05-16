//Import packages
import { Bounds, ScrollControls } from "@react-three/drei";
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
          <ScrollControls pages={20}>
            {/* <Environment background={true} files="./hdr.hdr" /> */}
            <Bounds margin={1}>
              {/* <OfficeModel /> */}
              <WoodenBall />
              <CameraController />
            </Bounds>
          </ScrollControls>
          <ambientLight intensity={1} />
        </Canvas>
      </Suspense>
    </div>
  );
}

export default App;
