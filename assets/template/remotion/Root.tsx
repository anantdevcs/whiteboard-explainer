import { Composition } from "remotion";
import { FunnelVideo } from "./FunnelVideo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="WhiteboardExplainer"
        component={FunnelVideo}
        durationInFrames={600}
        fps={30}
        width={1280}
        height={720}
      />
    </>
  );
};
