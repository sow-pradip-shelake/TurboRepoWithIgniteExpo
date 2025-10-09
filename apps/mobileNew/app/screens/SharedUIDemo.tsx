import React, { useState } from "react"
import { View, StyleSheet } from "react-native"
import { Alert, Card } from "@repo/ui"
import { Button } from "@repo/ui/native"
import { Screen } from "../components/Screen"
import { Text } from "../components/Text"
import { spacing } from "../theme/spacing"
import { colors } from "../theme/colors"

export function SharedUIDemoScreen() {
  const [count, setCount] = useState(0)
  const [message, setMessage] = useState("")

  return (
    <Screen preset="scroll" safeAreaEdges={["top", "bottom"]}>
      <View style={styles.container}>
        <Text style={styles.title}>Shared UI Components</Text>
        <Text style={styles.subtitle}>
          Using shared components from @repo/ui package (Hybrid Architecture)
        </Text>

        {/* Card Examples - Fully Shared Components */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Shared Card Components</Text>
          <Text style={styles.description}>
            These Card components use React Native Web and work identically on both web and mobile
          </Text>
          
          <Card
            title="Product Card"
            description="This is a basic card component that works on both web and mobile platforms using React Native Web."
            variant="default"
            style={styles.cardSpacing}
          />
          
          <Card
            title="Elevated Card"
            description="An elevated card with enhanced shadow for better visual hierarchy."
            variant="elevated"
            style={styles.cardSpacing}
          />
          
          <Card
            title="Interactive Card"
            description="This card is pressable and shows how interactions work across platforms."
            variant="outlined"
            onPress={() => Alert.success("Card pressed!", "Interaction")}
            style={styles.cardSpacing}
          />
        </View>

        {/* Counter Example */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Counter</Text>
          <Text style={styles.countText}>Count: {count}</Text>
          <View style={styles.buttonGroup}>
            <Button
              variant="primary"
              onPress={() => {
                const newCount = count + 1
                setCount(newCount)
                Alert.success(`Count increased to ${newCount}!`, "Success")
              }}
              style={styles.button}
            >
              Increment
            </Button>
            <Button
              variant="secondary"
              onPress={() => setCount(count - 1)}
              style={styles.button}
            >
              Decrement
            </Button>
            <Button
              variant="outline"
              onPress={() => setCount(0)}
              style={styles.button}
            >
              Reset
            </Button>
          </View>
        </View>

        {/* Message Example */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Message Example</Text>
          {message ? (
            <View style={styles.messageBox}>
              <Text style={styles.messageText}>{message}</Text>
            </View>
          ) : null}
          <View style={styles.buttonGroup}>
            <Button
              variant="primary"
              onPress={() => setMessage("Primary button pressed!")}
              style={styles.button}
            >
              Primary Action
            </Button>
            <Button
              variant="secondary"
              onPress={() => setMessage("Secondary button pressed!")}
              style={styles.button}
            >
              Secondary Action
            </Button>
            <Button
              variant="outline"
              onPress={() => setMessage("Outline button pressed!")}
              style={styles.button}
            >
              Outline Action
            </Button>
          </View>
        </View>

        {/* Disabled State */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Disabled State</Text>
          <View style={styles.buttonGroup}>
            <Button variant="primary" disabled style={styles.button}>
              Disabled Primary
            </Button>
            <Button variant="secondary" disabled style={styles.button}>
              Disabled Secondary
            </Button>
            <Button variant="outline" disabled style={styles.button}>
              Disabled Outline
            </Button>
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            🚀 This app is part of a Turborepo monorepo with shared UI components
          </Text>
        </View>
      </View>
    </Screen>
  )
}

const styles = StyleSheet.create({
  container: {
    padding: spacing.lg,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: colors.text,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textDim,
    marginBottom: spacing.xl,
  },
  section: {
    backgroundColor: colors.palette.neutral100,
    borderRadius: 12,
    padding: spacing.lg,
    marginBottom: spacing.md,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.text,
    marginBottom: spacing.md,
  },
  countText: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#2563eb",
    marginBottom: spacing.md,
  },
  buttonGroup: {
    gap: spacing.sm,
  },
  button: {
    marginBottom: spacing.xs,
  },
  messageBox: {
    backgroundColor: "#d1fae5",
    borderWidth: 1,
    borderColor: "#6ee7b7",
    borderRadius: 8,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  messageText: {
    color: "#065f46",
    fontSize: 14,
  },
  footer: {
    marginTop: spacing.xl,
    paddingTop: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  footerText: {
    fontSize: 12,
    color: colors.textDim,
    textAlign: "center",
  },
  description: {
    fontSize: 14,
    color: colors.textDim,
    marginBottom: spacing.md,
    lineHeight: 20,
  },
  cardSpacing: {
    marginBottom: spacing.sm,
  },
})
