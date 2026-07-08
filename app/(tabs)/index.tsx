import { ScrollView, StyleSheet, View, TouchableOpacity, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

// TODO: Replace with live data from the API in a later phase.
const MOCK_USERS: { id: number; name: string; email: string }[] = [];

const CARD_BG = '#1e293b';
const CARD_TEXT_MUTED = '#94a3b8';
const CARD_TEXT_BRIGHT = '#ffffff';
const LIVE_GREEN = '#22c55e';
const TABLE_HEADER_BG = '#f1f5f9';
const TABLE_BORDER = '#e2e8f0';
const TABLE_ROW_ALT = '#f8fafc';
const LINK_BLUE = '#0a7ea4';
const CONTENT_MAX_WIDTH = 700;

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export default function HomeScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const textColor = Colors[colorScheme].text;

  const isTablet = width >= 768;

  const hPadding = Math.round(clamp(16, width * 0.055, 32));
  const sectionGap = Math.round(clamp(16, width * 0.055, 32));
  const cardPadding = Math.round(clamp(14, width * 0.05, 28));
  const cardRadius = Math.round(clamp(12, width * 0.035, 20));
  const tableHPadding = Math.round(clamp(12, width * 0.04, 24));
  const titleSize = Math.round(clamp(22, width * 0.07, 32));
  const statNumberSize = Math.round(clamp(32, width * 0.11, 56));
  const tableRowVPadding = width < 400 ? 10 : width < 768 ? 14 : 16;

  return (
    <ScrollView
      style={[styles.container, isTablet && styles.containerTablet]}
      contentContainerStyle={[
        styles.contentContainer,
        {
          paddingHorizontal: hPadding,
          paddingBottom: insets.bottom + Math.max(sectionGap, 16),
          gap: sectionGap,
        },
        isTablet && { alignSelf: 'center', maxWidth: CONTENT_MAX_WIDTH },
      ]}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <ThemedText style={[styles.welcomeLabel, { fontSize: clamp(13, width * 0.036, 15) }]}>
            Welcome back,
          </ThemedText>
          <View style={[styles.userRow, { gap: clamp(6, width * 0.02, 10) }]}>
            <IconSymbol name="person.fill" size={clamp(18, width * 0.056, 26)} color={textColor} />
            <ThemedText type="title" style={[styles.userName, { fontSize: titleSize, lineHeight: titleSize + 6 }]}>
              User
            </ThemedText>
          </View>
        </View>
        <TouchableOpacity style={styles.logOutTouchable}>
          {/*
           * TODO: Wire up Log Out functionality in a later phase.
           * This should navigate to sign-in or clear auth state.
           */}
          <ThemedText style={[styles.logOut, { color: LINK_BLUE, fontSize: clamp(13, width * 0.036, 15) }]}>
            Log Out
          </ThemedText>
        </TouchableOpacity>
      </View>

      {/* Stats Card */}
      <View style={[styles.statsCard, { backgroundColor: CARD_BG, padding: cardPadding, borderRadius: cardRadius }]}>
        <View style={styles.statsCardHeader}>
          <ThemedText style={[styles.statsCardLabel, { color: CARD_TEXT_MUTED, fontSize: clamp(13, width * 0.036, 15) }]}>
            Total Registered Members
          </ThemedText>
          <View style={[styles.liveBadge, { paddingHorizontal: clamp(8, width * 0.025, 12), paddingVertical: clamp(2, width * 0.008, 4) }]}>
            <ThemedText style={[styles.liveBadgeText, { fontSize: clamp(10, width * 0.028, 13) }]}>
              LIVE
            </ThemedText>
          </View>
        </View>
        <ThemedText style={[styles.statsCardNumber, { fontSize: statNumberSize, lineHeight: statNumberSize + 4, marginTop: clamp(6, width * 0.02, 12) }]}>
          {MOCK_USERS.length}
        </ThemedText>
      </View>

      {/* System Directory */}
      <ThemedText type="subtitle" style={styles.sectionHeader}>
        System Directory
      </ThemedText>

      {/* Table */}
      {
        /*
         * The table uses flex column widths that reflow naturally.
         * On tablets (>= 768dp) it stays readable with the content max-width;
         * on very narrow phones the email text truncates with an ellipsis.
         * If more columns are added later, consider wrapping in a horizontal
         * ScrollView for narrow widths.
         */
      }
      <View style={styles.table}>
        <View style={[styles.tableHeaderRow, { backgroundColor: TABLE_HEADER_BG, paddingHorizontal: tableHPadding, paddingVertical: Math.max(tableRowVPadding - 2, 10) }]}>
          <ThemedText style={[styles.tableHeaderCell, styles.colId]}>ID</ThemedText>
          <ThemedText style={[styles.tableHeaderCell, styles.colName]}>NAME</ThemedText>
          <ThemedText style={[styles.tableHeaderCell, styles.colEmail]}>EMAIL ADDRESS</ThemedText>
        </View>
        {MOCK_USERS.map((user, index) => (
          <View
            key={user.id}
            style={[
              styles.tableRow,
              { paddingHorizontal: tableHPadding, paddingVertical: tableRowVPadding },
              index % 2 === 1 && { backgroundColor: TABLE_ROW_ALT },
            ]}
          >
            <ThemedText style={[styles.tableCell, styles.colId]}>{user.id}</ThemedText>
            <ThemedText style={[styles.tableCell, styles.colName]} numberOfLines={1}>
              {user.name}
            </ThemedText>
            <ThemedText style={[styles.tableCell, styles.colEmail]} numberOfLines={1} ellipsizeMode="tail">
              {user.email}
            </ThemedText>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  containerTablet: {
    alignItems: 'center',
  },
  contentContainer: {
    paddingBottom: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  headerLeft: {
    flexShrink: 1,
    flexGrow: 1,
  },
  welcomeLabel: {
    opacity: 0.6,
    marginBottom: 2,
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userName: {
    fontWeight: 'bold',
  },
  logOutTouchable: {
    paddingLeft: 12,
    paddingVertical: 4,
  },
  logOut: {
    fontWeight: '500',
  },
  statsCard: {},
  statsCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  statsCardLabel: {},
  liveBadge: {
    backgroundColor: LIVE_GREEN,
    borderRadius: 8,
  },
  liveBadgeText: {
    fontWeight: '700',
    color: CARD_TEXT_BRIGHT,
    letterSpacing: 0.5,
  },
  statsCardNumber: {
    fontWeight: 'bold',
  },
  sectionHeader: {
    marginTop: 4,
  },
  table: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  tableHeaderRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: TABLE_BORDER,
  },
  tableHeaderCell: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748b',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
  },
  tableCell: {
    fontSize: 14,
  },
  colId: {
    width: 50,
  },
  colName: {
    flex: 1,
  },
  colEmail: {
    flex: 1.5,
  },
});
