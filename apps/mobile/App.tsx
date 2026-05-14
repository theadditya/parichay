import { StatusBar } from "expo-status-bar";
import { useMemo, useState } from "react";
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { bookingModes, featuredCreators } from "./src/data/creators";
import { apiBaseUrl, hasSupabaseConfig } from "./src/lib/supabase";

type TabKey = "home" | "search" | "book" | "dashboard" | "profile";

const tabs: Array<{ key: TabKey; label: string }> = [
  { key: "home", label: "Home" },
  { key: "search", label: "Search" },
  { key: "book", label: "Book" },
  { key: "dashboard", label: "Work" },
  { key: "profile", label: "You" },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<TabKey>("home");
  const [query, setQuery] = useState("");
  const [budget, setBudget] = useState("50000");

  const filteredCreators = useMemo(() => {
    const term = query.trim().toLowerCase();

    if (!term) {
      return featuredCreators;
    }

    return featuredCreators.filter((creator) =>
      [creator.name, creator.role, creator.city, ...creator.tags]
        .join(" ")
        .toLowerCase()
        .includes(term)
    );
  }, [query]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="auto" />
      <View style={styles.app}>
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <Header />
          {activeTab === "home" ? <HomeScreen /> : null}
          {activeTab === "search" ? (
            <SearchScreen
              query={query}
              onQueryChange={setQuery}
              creators={filteredCreators}
            />
          ) : null}
          {activeTab === "book" ? (
            <BookScreen budget={budget} onBudgetChange={setBudget} />
          ) : null}
          {activeTab === "dashboard" ? <DashboardScreen /> : null}
          {activeTab === "profile" ? <ProfileScreen /> : null}
        </ScrollView>
        <View style={styles.tabBar}>
          {tabs.map((tab) => {
            const isActive = tab.key === activeTab;

            return (
              <Pressable
                accessibilityRole="button"
                key={tab.key}
                onPress={() => setActiveTab(tab.key)}
                style={[styles.tabButton, isActive && styles.tabButtonActive]}
              >
                <Text
                  style={[styles.tabButtonText, isActive && styles.tabTextActive]}
                >
                  {tab.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>
    </SafeAreaView>
  );
}

function Header() {
  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.brand}>ShotcutCrew</Text>
        <Text style={styles.headerMeta}>Creative production marketplace</Text>
      </View>
      <View style={styles.statusPill}>
        <View
          style={[
            styles.statusDot,
            hasSupabaseConfig ? styles.statusReady : styles.statusPending,
          ]}
        />
        <Text style={styles.statusText}>
          {hasSupabaseConfig ? "Live" : "Setup"}
        </Text>
      </View>
    </View>
  );
}

function HomeScreen() {
  return (
    <View style={styles.screen}>
      <View style={styles.heroPanel}>
        <Text style={styles.heroEyebrow}>Verified crews on demand</Text>
        <Text style={styles.heroTitle}>Plan, assemble, and execute shoots.</Text>
        <Text style={styles.heroBody}>
          Book photographers, videographers, studios, editors, equipment, and
          full production teams from one mobile workflow.
        </Text>
        <View style={styles.metricRow}>
          <Metric label="Creators" value="240+" />
          <Metric label="Cities" value="18" />
          <Metric label="Escrow" value="Ready" />
        </View>
      </View>

      <Text style={styles.sectionTitle}>Today</Text>
      <View style={styles.timelineCard}>
        <Text style={styles.cardTitle}>Brand film crew shortlist</Text>
        <Text style={styles.cardCopy}>
          Three verified teams match the brief. Review availability and lock a
          booking window.
        </Text>
        <View style={styles.progressTrack}>
          <View style={styles.progressFill} />
        </View>
      </View>
    </View>
  );
}

function SearchScreen({
  query,
  onQueryChange,
  creators,
}: {
  query: string;
  onQueryChange: (value: string) => void;
  creators: typeof featuredCreators;
}) {
  return (
    <View style={styles.screen}>
      <Text style={styles.sectionTitle}>Find creators</Text>
      <TextInput
        autoCapitalize="none"
        onChangeText={onQueryChange}
        placeholder="Search city, role, or style"
        placeholderTextColor="#8b7b70"
        style={styles.input}
        value={query}
      />
      {creators.map((creator) => (
        <View key={creator.id} style={styles.creatorCard}>
          <View style={styles.creatorHeader}>
            <View>
              <Text style={styles.cardTitle}>{creator.name}</Text>
              <Text style={styles.cardMeta}>
                {creator.role} · {creator.city}
              </Text>
            </View>
            <Text style={styles.rating}>{creator.rating}</Text>
          </View>
          <Text style={styles.rate}>{creator.dayRate}</Text>
          <View style={styles.tagRow}>
            {creator.tags.map((tag) => (
              <Text key={tag} style={styles.tag}>
                {tag}
              </Text>
            ))}
          </View>
        </View>
      ))}
    </View>
  );
}

function BookScreen({
  budget,
  onBudgetChange,
}: {
  budget: string;
  onBudgetChange: (value: string) => void;
}) {
  return (
    <View style={styles.screen}>
      <Text style={styles.sectionTitle}>Create booking</Text>
      <View style={styles.formCard}>
        <Text style={styles.fieldLabel}>Project type</Text>
        <View style={styles.segmentRow}>
          <Text style={[styles.segment, styles.segmentActive]}>Event</Text>
          <Text style={styles.segment}>Brand</Text>
          <Text style={styles.segment}>Wedding</Text>
        </View>
        <Text style={styles.fieldLabel}>Budget</Text>
        <TextInput
          keyboardType="number-pad"
          onChangeText={onBudgetChange}
          style={styles.input}
          value={budget}
        />
        <Pressable style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>Match verified crew</Text>
        </Pressable>
      </View>

      {bookingModes.map((mode) => (
        <View key={mode.title} style={styles.modeRow}>
          <Text style={styles.cardTitle}>{mode.title}</Text>
          <Text style={styles.cardCopy}>{mode.detail}</Text>
        </View>
      ))}
    </View>
  );
}

function DashboardScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.sectionTitle}>Production work</Text>
      <View style={styles.timelineCard}>
        <Text style={styles.cardTitle}>Pending escrow funding</Text>
        <Text style={styles.cardCopy}>
          Razorpay server routes stay in the hosted Next.js app. Mobile calls
          them from {apiBaseUrl}.
        </Text>
      </View>
      <View style={styles.timelineCard}>
        <Text style={styles.cardTitle}>Creator availability</Text>
        <Text style={styles.cardCopy}>
          Availability sync will use Supabase once mobile env keys are added.
        </Text>
      </View>
    </View>
  );
}

function ProfileScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.sectionTitle}>Account</Text>
      <View style={styles.formCard}>
        <Text style={styles.cardTitle}>Client workspace</Text>
        <Text style={styles.cardCopy}>
          Sign-in, saved creators, bookings, and profile settings are ready to
          connect through the Supabase client module.
        </Text>
        <Pressable style={styles.secondaryButton}>
          <Text style={styles.secondaryButtonText}>Continue with phone</Text>
        </Pressable>
      </View>
    </View>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.metric}>
      <Text style={styles.metricValue}>{value}</Text>
      <Text style={styles.metricLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#fffcf8",
  },
  app: {
    flex: 1,
    backgroundColor: "#fffcf8",
  },
  content: {
    paddingBottom: 108,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  header: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  brand: {
    color: "#2d1b11",
    fontSize: 26,
    fontWeight: "800",
    letterSpacing: 0,
  },
  headerMeta: {
    color: "#77675d",
    fontSize: 13,
    marginTop: 3,
  },
  statusPill: {
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderColor: "#eadfd5",
    borderRadius: 999,
    borderWidth: 1,
    flexDirection: "row",
    gap: 7,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  statusDot: {
    borderRadius: 999,
    height: 8,
    width: 8,
  },
  statusReady: {
    backgroundColor: "#16a34a",
  },
  statusPending: {
    backgroundColor: "#f97316",
  },
  statusText: {
    color: "#3f2a1c",
    fontSize: 12,
    fontWeight: "700",
  },
  screen: {
    gap: 14,
  },
  heroPanel: {
    backgroundColor: "#2d1b11",
    borderRadius: 28,
    overflow: "hidden",
    padding: 24,
  },
  heroEyebrow: {
    color: "#fed7aa",
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 0,
    marginBottom: 12,
    textTransform: "uppercase",
  },
  heroTitle: {
    color: "#fff7ed",
    fontSize: 36,
    fontWeight: "900",
    letterSpacing: 0,
    lineHeight: 40,
  },
  heroBody: {
    color: "#f7d8c5",
    fontSize: 16,
    lineHeight: 24,
    marginTop: 14,
  },
  metricRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 24,
  },
  metric: {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 16,
    flex: 1,
    padding: 12,
  },
  metricValue: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "900",
  },
  metricLabel: {
    color: "#f7d8c5",
    fontSize: 11,
    marginTop: 4,
  },
  sectionTitle: {
    color: "#2d1b11",
    fontSize: 22,
    fontWeight: "900",
    marginTop: 6,
  },
  timelineCard: {
    backgroundColor: "#ffffff",
    borderColor: "#eadfd5",
    borderRadius: 20,
    borderWidth: 1,
    padding: 18,
  },
  cardTitle: {
    color: "#2d1b11",
    fontSize: 17,
    fontWeight: "800",
  },
  cardCopy: {
    color: "#6f5f55",
    fontSize: 14,
    lineHeight: 21,
    marginTop: 6,
  },
  cardMeta: {
    color: "#7d6d62",
    fontSize: 13,
    marginTop: 4,
  },
  progressTrack: {
    backgroundColor: "#f4e9df",
    borderRadius: 999,
    height: 10,
    marginTop: 18,
    overflow: "hidden",
  },
  progressFill: {
    backgroundColor: "#f97316",
    borderRadius: 999,
    height: "100%",
    width: "66%",
  },
  input: {
    backgroundColor: "#ffffff",
    borderColor: "#eadfd5",
    borderRadius: 16,
    borderWidth: 1,
    color: "#2d1b11",
    fontSize: 16,
    minHeight: 52,
    paddingHorizontal: 16,
  },
  creatorCard: {
    backgroundColor: "#ffffff",
    borderColor: "#eadfd5",
    borderRadius: 20,
    borderWidth: 1,
    padding: 18,
  },
  creatorHeader: {
    alignItems: "flex-start",
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 14,
  },
  rating: {
    backgroundColor: "#ecfccb",
    borderRadius: 999,
    color: "#3f6212",
    fontSize: 13,
    fontWeight: "900",
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  rate: {
    color: "#2d1b11",
    fontSize: 15,
    fontWeight: "800",
    marginTop: 14,
  },
  tagRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 14,
  },
  tag: {
    backgroundColor: "#fff7ed",
    borderColor: "#fed7aa",
    borderRadius: 999,
    borderWidth: 1,
    color: "#9a3412",
    fontSize: 12,
    fontWeight: "700",
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  formCard: {
    backgroundColor: "#ffffff",
    borderColor: "#eadfd5",
    borderRadius: 20,
    borderWidth: 1,
    gap: 12,
    padding: 18,
  },
  fieldLabel: {
    color: "#4d3b2e",
    fontSize: 13,
    fontWeight: "800",
  },
  segmentRow: {
    flexDirection: "row",
    gap: 8,
  },
  segment: {
    backgroundColor: "#f8efe6",
    borderRadius: 999,
    color: "#6f5f55",
    flex: 1,
    fontSize: 13,
    fontWeight: "800",
    overflow: "hidden",
    paddingVertical: 11,
    textAlign: "center",
  },
  segmentActive: {
    backgroundColor: "#2d1b11",
    color: "#ffffff",
  },
  primaryButton: {
    alignItems: "center",
    backgroundColor: "#f97316",
    borderRadius: 16,
    minHeight: 52,
    justifyContent: "center",
  },
  primaryButtonText: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "900",
  },
  secondaryButton: {
    alignItems: "center",
    backgroundColor: "#2d1b11",
    borderRadius: 16,
    minHeight: 52,
    justifyContent: "center",
    marginTop: 6,
  },
  secondaryButtonText: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "900",
  },
  modeRow: {
    backgroundColor: "#ffffff",
    borderColor: "#eadfd5",
    borderRadius: 18,
    borderWidth: 1,
    padding: 16,
  },
  tabBar: {
    backgroundColor: "#ffffff",
    borderColor: "#eadfd5",
    borderRadius: 24,
    borderWidth: 1,
    bottom: 20,
    flexDirection: "row",
    gap: 4,
    left: 16,
    padding: 6,
    position: "absolute",
    right: 16,
  },
  tabButton: {
    alignItems: "center",
    borderRadius: 18,
    flex: 1,
    minHeight: 48,
    justifyContent: "center",
  },
  tabButtonActive: {
    backgroundColor: "#2d1b11",
  },
  tabButtonText: {
    color: "#7d6d62",
    fontSize: 12,
    fontWeight: "800",
  },
  tabTextActive: {
    color: "#ffffff",
  },
});
