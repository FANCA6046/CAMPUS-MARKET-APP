import { Image, StyleSheet, Text, View } from "react-native";
import { Button } from "../../features/shared/components/button";
import Wrapper from "../../features/shared/components/wrapper";
import { colors, SPACING, TYPOGRAPHY } from "../../lib/constants";

export default function Index() {
  return (
    <Wrapper style={styles.container}>
      <Top />
      <Bottom />
    </Wrapper>
  );
}

const Top = () => {
  return (
    <View style={styles.top}>
      <View style={styles.subContainer}>
        <Image
          source={require("../../assets/images/images1/branding/app-icon-green.png")}
          style={styles.image}
        />
        <View styles={styles.subContainer}>
          <Text style={styles.title}>Campus</Text>
          <Text style={styles.title}>Market</Text>
        </View>
      </View>

      <View>
        <Text style={styles.subTitle}>Your Campus</Text>
        <Text style={styles.subTitle}>Your Marketplace</Text>
      </View>
    </View>
  );
};

const Bottom = () => {
  return (
    <View style={styles.bottom}>
      <Image
        source={require("../../assets/images/images1/hero/hero-students.png")}
        style={styles.hero}
      />
      <View style={{ gap: SPACING.md }}>
        <Button
          text="Get Started"
          onPress={() => {}}
          style={styles.button1}
          textStyle={styles.buttonText1}
        />
        <Button
          text="I already have an account"
          onPress={() => {}}
          style={styles.button2}
          textStyle={styles.buttonText2}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
  },
  top: {
    flex: 0.35,
    alignItems: "center",
    justifyContent: "flex-end",
  },
  bottom: {
    flex: 0.65,
    marginTop: SPACING.lg,
  },
  title: {
    fontSize: TYPOGRAPHY.heading1.fontSize,
    fontWeight: TYPOGRAPHY.heading1.fontWeight,
    color: colors.backgroundColor,
  },
  subTitle: {
    fontSize: TYPOGRAPHY.bodyLarge.fontSize,
    fontWeight: TYPOGRAPHY.bodyLarge.fontWeight,
    color: colors.backgroundColor,
    textAlign: "center",
  },
  image: {
    width: 100,
    height: 100,
  },
  subContainer: {
    flexDirection: "row",
    gap: SPACING.sm,
    alignItems: "center",
    marginBottom: SPACING.md,
  },
  hero: {
    width: "100%",
    height: "60%",
  },

  button1: {
    backgroundColor: colors.backgroundColor,
    borderRadius: SPACING.xl,
  },
  button2: {
    backgroundColor: "transparent",
    borderRadius: SPACING.xl,
    borderWidth: 1,
    borderWidthColor: colors.backgroundColor,
  },
  buttonText1: {
    color: colors.secondary,
  },
  buttonText2: {
    color: colors.backgroundColor,
  },
});
