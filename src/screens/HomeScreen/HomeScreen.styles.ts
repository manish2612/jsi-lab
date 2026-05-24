import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  darkBg: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  homeContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 28,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#F8FAFC',
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#38BDF8',
    fontWeight: '600',
    marginTop: 4,
  },
  menuCard: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#334155',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  menuCardLocked: {
    backgroundColor: '#0F172A',
    borderColor: '#1E293B',
    borderStyle: 'dashed',
    opacity: 0.6,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardBadge: {
    fontSize: 10,
    fontWeight: '800',
    color: '#38BDF8',
    backgroundColor: 'rgba(56, 189, 248, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    letterSpacing: 0.5,
  },
  cardBadgeLocked: {
    color: '#64748B',
    backgroundColor: 'rgba(100, 116, 139, 0.1)',
  },
  cardArrow: {
    color: '#38BDF8',
    fontSize: 18,
    fontWeight: '700',
  },
  cardArrowLocked: {
    fontSize: 14,
  },
  menuCardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#F1F5F9',
    marginBottom: 8,
  },
  menuCardTitleLocked: {
    fontSize: 18,
    fontWeight: '700',
    color: '#475569',
    marginBottom: 8,
  },
  menuCardDescription: {
    fontSize: 13,
    color: '#94A3B8',
    lineHeight: 18,
    marginBottom: 16,
  },
  tagRow: {
    flexDirection: 'row',
    gap: 8,
  },
  tag: {
    fontSize: 11,
    color: '#E2E8F0',
    backgroundColor: '#334155',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    fontWeight: '500',
  },
});
