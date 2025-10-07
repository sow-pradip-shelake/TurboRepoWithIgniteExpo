import React, { useState } from "react"
import { View, StyleSheet } from "react-native"
import { Button, Alert } from "@repo/ui/native"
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
          Using Button component from @repo/ui package
        </Text>

        {/* Counter Example */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Counter Example</Text>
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
})
