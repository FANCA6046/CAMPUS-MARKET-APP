import { StyleSheet, View } from "react-native";
import { colors, SPACING } from "../../../lib/constants";

export default function Wrapper({ children, style }) {
  return <View style={[styles.container, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundColor,
    paddingHorizontal: SPACING.sm,
  },
});
