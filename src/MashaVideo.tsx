import {
  AbsoluteFill,
  Audio,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  staticFile,
  interpolate,
  spring,
} from "remotion";

type Scene = { text: string; start: number; end: number; emoji: string };

export const MashaVideo: React.FC<{ audioSrc: string; scenes: Scene[] }> = ({
  audioSrc,
  scenes,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#05070d" }}>
      <Audio src={staticFile(audioSrc)} />

      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 25%, rgba(56,189,248,0.18), transparent 55%), radial-gradient(circle at 50% 80%, rgba(239,68,68,0.16), transparent 60%)",
        }}
      />

      {scenes.map((s, i) => (
        <Sequence key={i} from={s.start} durationInFrames={s.end - s.start}>
          <SceneView text={s.text} emoji={s.emoji} />
        </Sequence>
      ))}

      <AbsoluteFill
        style={{
          boxShadow: "inset 0 0 300px 90px rgba(0,0,0,0.9)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

const SceneView: React.FC<{ text: string; emoji: string }> = ({ text, emoji }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 200 } });
  const opacity = interpolate(enter, [0, 1], [0, 1]);
  const translateY = interpolate(enter, [0, 1], [70, 0]);
  const scale = 1 + 0.02 * Math.sin((frame / fps) * 2);
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 10, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: 90,
        opacity: opacity * fadeOut,
        transform: `translateY(${translateY}px) scale(${scale})`,
      }}
    >
      <div style={{ fontSize: 150, marginBottom: 40, lineHeight: 1 }}>{emoji}</div>
      <h1
        style={{
          color: "#f8fafc",
          fontSize: 82,
          fontWeight: 800,
          fontFamily: "system-ui, -apple-system, sans-serif",
          textAlign: "center",
          lineHeight: 1.15,
          whiteSpace: "pre-line",
          textShadow: "0 6px 40px rgba(56,189,248,0.35)",
        }}
      >
        {text}
      </h1>
    </AbsoluteFill>
  );
};
