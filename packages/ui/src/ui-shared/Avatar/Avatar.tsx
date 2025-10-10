import React from "react"
import { View, Text, Image, StyleSheet, Pressable } from "react-native"
import { AvatarProps } from "./types"

export const Avatar: React.FC<AvatarProps> = ({
  source,
  size = "medium",
  fallbackText,
  style,
  onPress,
}) => {
  const avatarSize = typeof size === "number" ? size : getSizeValue(size)

  const avatarStyles = [
    styles.avatar,
    { width: avatarSize, height: avatarSize, borderRadius: avatarSize / 2 },
    style,
  ]

  const AvatarContent = () => (
    <View style={avatarStyles}>
      {source ? (
        <Image
          source={typeof source === "string" ? { uri: source } : source}
          style={styles.image}
          resizeMode="cover"
        />
      ) : (
        <Text style={[styles.fallbackText, { fontSize: avatarSize * 0.4 }]}>
          {getFallbackText(fallbackText)}
        </Text>
      )}
    </View>
  )

  if (onPress) {
    return (
      <Pressable onPress={onPress}>
        <AvatarContent />
      </Pressable>
    )
  }

  return <AvatarContent />
}

function getSizeValue(size: "small" | "medium" | "large"): number {
  switch (size) {
    case "small":
      return 32
    case "medium":
      return 48
    case "large":
      return 64
    default:
      return 48
  }
}

function getFallbackText(text?: string): string {
  if (!text) return "?"
  return text.charAt(0).toUpperCase()
}

const styles = StyleSheet.create({
  avatar: {
    backgroundColor: "#e5e7eb",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  fallbackText: {
    color: "#6b7280",
    fontWeight: "600",
  },
})
