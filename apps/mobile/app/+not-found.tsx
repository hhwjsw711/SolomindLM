import { useMobileI18n } from "@mobile/i18n/useMobileI18n";
import { Link, Stack } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useColorScheme } from "@/components/useColorScheme";

export default function NotFoundScreen() {
  const dark = useColorScheme() === "dark";
  const textColor = dark ? "#F5F1E6" : "#161311";
  const { locale, toggleLocale, t } = useMobileI18n();

  return (
    <>
      <Stack.Screen options={{ title: t("notFound.headerTitle") }} />
      <View style={[styles.container, { backgroundColor: dark ? "#161311" : "#F5F1E6" }]}>
        <Text style={[styles.title, { color: textColor }]}>{t("notFound.title")}</Text>

        <Link href="/" style={styles.link}>
          <Text style={[styles.linkText, dark && styles.linkTextDark]}>{t("notFound.goHome")}</Text>
        </Link>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={
            locale === "zh-CN" ? t("locale.toggleA11yToEn") : t("locale.toggleA11yToZh")
          }
          onPress={toggleLocale}
          style={[styles.localeButton, { borderColor: textColor }]}
        >
          <Text style={{ color: textColor, fontSize: 13, fontWeight: "600" }}>
            {locale === "zh-CN" ? t("locale.switchToEn") : t("locale.switchToZh")}
          </Text>
        </Pressable>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 20,
    lineHeight: 28,
    textAlign: "center",
    fontWeight: "bold",
  },
  link: {
    marginTop: 15,
    paddingVertical: 15,
  },
  linkText: {
    fontSize: 14,
    color: "#2e78b7",
  },
  linkTextDark: {
    color: "#6aa9de",
  },
  localeButton: {
    marginTop: 12,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderWidth: 1,
    borderRadius: 8,
  },
});
