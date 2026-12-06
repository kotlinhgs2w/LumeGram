import { StyleSheet, Text, View } from "react-native";

const highlights = [
  { label: "Architecture", value: "Expo + TypeScript" },
  { label: "Backend", value: "Supabase foundation" },
  { label: "Build", value: "GitHub Actions" },
];

export default function HomeScreen() {
  return (
    <View style={styles.screen}>
      <View style={styles.glowTop} />
      <View style={styles.header}>
        <View style={styles.logo}>
          <Text style={styles.logoText}>L</Text>
        </View>
        <Text style={styles.eyebrow}>A NEW WAY TO CONNECT</Text>
      </View>

      <View style={styles.hero}>
        <Text style={styles.wordmark}>LumeGram</Text>
        <Text style={styles.title}>Your conversations,{"\n"}beautifully connected.</Text>
        <Text style={styles.subtitle}>
          A fresh messaging experience is taking shape. The foundation is being built
          before the features — with real infrastructure, security and testing.
        </Text>
      </View>

      <View style={styles.statusCard}>
        <View style={styles.statusRow}>
          <View style={styles.statusDot} />
          <Text style={styles.statusLabel}>PROJECT FOUNDATION</Text>
          <Text style={styles.phase}>PHASE 01</Text>
        </View>
        {highlights.map((item) => (
          <View style={styles.infoRow} key={item.label}>
            <Text style={styles.infoLabel}>{item.label}</Text>
            <Text style={styles.infoValue}>{item.value}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.footer}>BUILT WITH CARE · LUMEGRAM</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#08111F",
    paddingHorizontal: 26,
    paddingTop: 76,
    paddingBottom: 34,
    overflow: "hidden",
  },
  glowTop: {
    position: "absolute",
    top: -145,
    right: -100,
    width: 330,
    height: 330,
    borderRadius: 180,
    backgroundColor: "#123D68",
    opacity: 0.45,
  },
  header: { alignItems: "center", gap: 13 },
  logo: {
    width: 58,
    height: 58,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#173C61",
    borderWidth: 1,
    borderColor: "rgba(154,211,255,0.38)",
  },
  logoText: { color: "#D9F0FF", fontSize: 31, fontWeight: "800" },
  eyebrow: { color: "#8FAFCB", fontSize: 10, letterSpacing: 3, fontWeight: "700" },
  hero: { marginTop: 76 },
  wordmark: { color: "#7CC8FF", fontSize: 17, fontWeight: "700", letterSpacing: 1 },
  title: {
    color: "#F4F8FC",
    fontSize: 37,
    lineHeight: 44,
    fontWeight: "700",
    letterSpacing: -1.2,
    marginTop: 15,
  },
  subtitle: {
    color: "#9AAFC3",
    fontSize: 15,
    lineHeight: 24,
    marginTop: 18,
    maxWidth: 340,
  },
  statusCard: {
    marginTop: 42,
    padding: 20,
    borderRadius: 25,
    backgroundColor: "rgba(24,46,69,0.78)",
    borderWidth: 1,
    borderColor: "rgba(167,211,245,0.18)",
  },
  statusRow: { flexDirection: "row", alignItems: "center", marginBottom: 18 },
  statusDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: "#66D6B0", marginRight: 9 },
  statusLabel: { color: "#D7E8F6", fontSize: 10, letterSpacing: 1.5, fontWeight: "700" },
  phase: { marginLeft: "auto", color: "#7CC8FF", fontSize: 10, fontWeight: "700" },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: "rgba(190,220,244,0.1)",
  },
  infoLabel: { color: "#91A9BE", fontSize: 13 },
  infoValue: { color: "#E3F1FC", fontSize: 13, fontWeight: "600" },
  footer: {
    marginTop: "auto",
    textAlign: "center",
    color: "#536E86",
    fontSize: 9,
    letterSpacing: 2,
    fontWeight: "700",
  },
});
