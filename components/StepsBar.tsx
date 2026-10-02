import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import { LayoutChangeEvent, Pressable, Text, View } from "react-native";
import Svg, { Path } from "react-native-svg";

type Step = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress?: () => void;
};

type Props = {
  steps: [Step, Step, Step];
  fill?: string;
  pressedFill?: string;
  iconColor?: string;
  textColor?: string;
};

const HEIGHT = 100;
const RADIUS = 20;     // cantos externos do retângulo
const DEPTH = 28;      // quão pontuda é a seta ">"
const GAP = 14;        // espaço entre as seções
const TIP_RADIUS = 5; // arredondamento da ponta (0 = pontuda)
const EDGE_RADIUS = 8; // suaviza os cantos onde a ponta encontra topo/base
const OVERLAP = DEPTH - GAP;

type Pt = [number, number];

// Desenha um polígono com vértices arredondados (curva quadrática em cada canto)
function roundedPath(pts: Pt[], radii: number[]) {
  const n = pts.length;
  let d = "";

  for (let i = 0; i < n; i++) {
    const p = pts[i];
    const prev = pts[(i - 1 + n) % n];
    const next = pts[(i + 1) % n];

    const v1: Pt = [prev[0] - p[0], prev[1] - p[1]];
    const v2: Pt = [next[0] - p[0], next[1] - p[1]];
    const l1 = Math.hypot(v1[0], v1[1]);
    const l2 = Math.hypot(v2[0], v2[1]);
    const r = Math.min(radii[i], l1 / 2, l2 / 2);

    const a: Pt = [p[0] + (v1[0] / l1) * r, p[1] + (v1[1] / l1) * r];
    const b: Pt = [p[0] + (v2[0] / l2) * r, p[1] + (v2[1] / l2) * r];

    d += `${i === 0 ? "M" : "L"} ${a[0]} ${a[1]} Q ${p[0]} ${p[1]} ${b[0]} ${b[1]} `;
  }

  return d + "Z";
}

function buildPath(sw: number, h: number, i: number) {
  const d = DEPTH;
  const mid = h / 2;
  const R = RADIUS;
  const E = EDGE_RADIUS;
  const T = TIP_RADIUS;

  if (i === 0) {
    return roundedPath(
      [[0, 0], [sw - d, 0], [sw, mid], [sw - d, h], [0, h]],
      [R, E, T, E, R]
    );
  }
  if (i === 1) {
    return roundedPath(
      [[0, 0], [sw - d, 0], [sw, mid], [sw - d, h], [0, h], [d, mid]],
      [E, E, T, E, E, T + 4]
    );
  }
  return roundedPath(
    [[0, 0], [sw, 0], [sw, h], [0, h], [d, mid]],
    [E, R, R, E, T + 4]
  );
}

export default function StepsBar({
  steps,
  fill = "#f0e8ce",
  pressedFill = "#bfb494",
  iconColor = "#000000",
  textColor = "#000000",
}: Props) {
  const [w, setW] = useState(0);

  const onLayout = (e: LayoutChangeEvent) => setW(e.nativeEvent.layout.width);

  const sw = (w + 2 * OVERLAP) / 3;

  return (
    <View onLayout={onLayout} style={{ height: HEIGHT, flexDirection: "row" }}>
      {w > 0 &&
        steps.map((s, i) => (
          <Pressable
            key={i}
            onPress={() => s.onPress?.()}
            accessibilityRole="button"
            accessibilityLabel={s.label}
            style={{
              width: sw,
              height: HEIGHT,
              marginLeft: i === 0 ? 0 : -OVERLAP,
              zIndex: i,
            }}
          >
            {({ pressed }) => (
              <>
                <Svg
                  width={sw}
                  height={HEIGHT}
                  pointerEvents="none"
                  style={{ position: "absolute", top: 0, left: 0 }}
                >
                  <Path
                    d={buildPath(sw, HEIGHT, i)}
                    fill={pressed ? pressedFill : fill}
                  />
                </Svg>

                <View
                  pointerEvents="none"
                  style={{
                    flex: 1,
                    alignItems: "center",
                    justifyContent: "center",
                    paddingLeft: i === 0 ? 8 : DEPTH + 4,
                    paddingRight: i === 2 ? 8 : DEPTH,
                  }}
                >
                  <Ionicons name={s.icon} size={30} color={iconColor} />
                  <Text
                    className="mt-3 text-center font-sans-extrabold text-sm"
                    style={{ color: textColor }}
                    numberOfLines={3}
                  >
                    {s.label}
                  </Text>
                </View>
              </>
            )}
          </Pressable>
        ))}
    </View>
  );
}