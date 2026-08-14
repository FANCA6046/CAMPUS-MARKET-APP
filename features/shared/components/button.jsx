import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { colors, SPACING } from "../../../lib/constants";

export function Button({ text, onPress, style, textStyle }) {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.button, style]}>
      <Text style={styles.text, textStyle}>{text}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.primary,
    padding: SPACING.md,
    borderRadius: SPACING.md,
    alignItems: "center",
    justifyContent: "center",
  },
})
