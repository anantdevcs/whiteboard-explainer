import React from "react";
import { interpolate, useCurrentFrame, Easing } from "remotion";
import { loadFont } from "@remotion/google-fonts/ArchitectsDaughter";

const { fontFamily } = loadFont();

export const SketchyPath: React.FC<{
  d: string;
  startFrame: number;
  duration: number;
  stroke?: string;
  strokeWidth?: number;
  fill?: string;
  opacity?: number;
}> = ({
  d,
  startFrame,
  duration,
  stroke = "#000",
  strokeWidth = 2,
  fill = "none",
  opacity = 1,
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [startFrame, startFrame + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });

  const pathRef = React.useRef<SVGPathElement>(null);
  const [length, setLength] = React.useState(0);

  React.useEffect(() => {
    if (pathRef.current) setLength(pathRef.current.getTotalLength());
  }, []);

  return (
    <path
      ref={pathRef}
      d={d}
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeDasharray={length || 1000}
      strokeDashoffset={length * (1 - progress)}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ opacity }}
    />
  );
};

export const HandDrawnText: React.FC<{
  text: string;
  x: number;
  y: number;
  startFrame: number;
  fontSize?: number;
  color?: string;
  align?: "start" | "middle" | "end";
}> = ({ text, x, y, startFrame, fontSize = 24, color = "#000", align = "middle" }) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [startFrame, startFrame + text.length * 2], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <text
      x={x}
      y={y}
      fontFamily={fontFamily}
      fontSize={fontSize}
      fill={color}
      textAnchor={align}
      style={{ filter: "url(#rough-paper)" }}
    >
      {text.slice(0, Math.floor(text.length * progress))}
    </text>
  );
};
