import { Html, Plane } from "@react-three/drei";
import { DoubleSide } from "three";
import App from "./legacy/App";
import PortPanelCardViewer from "./legacy/components/PortPanelCardViewer";

const WebPage = (): React.JSX.Element => {
  return (
    <Plane
      args={[600, 340]}
      position={[0, 10, 72]}
      material-color={"hotpink"}
      material-side={DoubleSide}
    >
      <Html
        className="threedsitehtml"
        position={[0, 0, 10]}
        transform
        // material={<meshPhysicalMaterial side={DoubleSide} />}
      >
        {/* <App /> */}
        <div style={{ width: "24000px", height: "13000px" }}>
          <PortPanelCardViewer toggle={true} />
        </div>
        {/* <h1>HELLO!</h1> */}
      </Html>
    </Plane>
  );
};

export default WebPage;
