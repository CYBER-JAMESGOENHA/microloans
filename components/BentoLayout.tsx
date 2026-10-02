import React from "react";
import {
    Pressable,
    View,
    type DimensionValue,
    type StyleProp,
    type ViewStyle,
} from "react-native";

type BentoLayoutProps = {
  left: React.ReactNode;
  topRight: React.ReactNode;
  bottomRight: React.ReactNode;

  /** Altura total do layout (px). Padrão: 280 */
  height?: number;
  /** Largura total: número (px) ou string ("100%", "90%"). Padrão: "100%" */
  width?: DimensionValue;
  /** Proporção da largura da caixa esquerda (0.2 a 0.8). Padrão: 0.5 */
  leftWidthRatio?: number;
  /** Proporção da altura da coluna direita ocupada pela caixa de cima (0.2 a 0.8). Padrão: 0.5 */
  topRightHeightRatio?: number;
  /** Espaço entre as caixas (px). Padrão: 12 */
  gap?: number;
  /** Raio dos cantos (px). Padrão: 24 */
  borderRadius?: number;
  /** Padding interno das caixas (px). Padrão: 16 */
  padding?: number;

  /** Estilo do container externo (ex.: { marginTop: 40 }) */
  style?: StyleProp<ViewStyle>;

  onPressLeft?: () => void;
  onPressTopRight?: () => void;
  onPressBottomRight?: () => void;

  leftStyle?: StyleProp<ViewStyle>;
  topRightStyle?: StyleProp<ViewStyle>;
  bottomRightStyle?: StyleProp<ViewStyle>;
};

type BoxProps = {
  children: React.ReactNode;
  height: number;
  borderRadius: number;
  padding: number;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
};

const clamp = (v: number, min = 0.2, max = 0.8) =>
  Math.min(max, Math.max(min, v));

function Box({ children, height, borderRadius, padding, onPress, style }: BoxProps) {
  // Altura explícita em px: não depende de flex/stretch
  const base: StyleProp<ViewStyle> = [
    {
      height,
      borderRadius,
      padding,
      overflow: "hidden",
      backgroundColor: "#f0e8ce",
    },
    style,
  ];

  // Todas as caixas são botões
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        base,
        pressed && { opacity: 0.85, transform: [{ scale: 0.98 }] },
      ]}
    >
      {children}
    </Pressable>
  );
}

export default function BentoLayout({
  left,
  topRight,
  bottomRight,
  height = 280,
  width = "100%",
  leftWidthRatio = 0.5,
  topRightHeightRatio = 0.5,
  gap = 12,
  borderRadius = 24,
  padding = 16,
  style,
  onPressLeft,
  onPressTopRight,
  onPressBottomRight,
  leftStyle,
  topRightStyle,
  bottomRightStyle,
}: BentoLayoutProps) {
  const lr = clamp(leftWidthRatio);
  const tr = clamp(topRightHeightRatio);

  // Alturas calculadas em px (top + gap + bottom = height)
  const available = Math.max(0, height - gap);
  const topHeight = available * tr;
  const bottomHeight = available - topHeight;

  return (
    <View
      style={[
        {
          flexDirection: "row",
          width,
          height,
          gap,
          alignSelf: "center",
          alignItems: "flex-start",
        },
        style,
      ]}
    >
      {/* Caixa alta (esquerda) */}
      <View style={{ flex: lr * 100 }}>
        <Box
          height={height}
          borderRadius={borderRadius}
          padding={padding}
          onPress={onPressLeft}
          style={leftStyle}
        >
          {left}
        </Box>
      </View>

      {/* Coluna direita */}
      <View style={{ flex: (1 - lr) * 100, height, gap }}>
        <Box
          height={topHeight}
          borderRadius={borderRadius}
          padding={padding}
          onPress={onPressTopRight}
          style={topRightStyle}
        >
          {topRight}
        </Box>
        <Box
          height={bottomHeight}
          borderRadius={borderRadius}
          padding={padding}
          onPress={onPressBottomRight}
          style={bottomRightStyle}
        >
          {bottomRight}
        </Box>
      </View>
    </View>
  );
}