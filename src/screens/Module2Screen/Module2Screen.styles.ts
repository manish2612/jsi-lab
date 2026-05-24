import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  darkBg: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  screenContainer: {
    padding: 20,
  },
  card: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#334155',
  },
  cardDisabled: {
    opacity: 0.4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#F1F5F9',
    marginBottom: 8,
  },
  cardDescription: {
    fontSize: 13,
    color: '#94A3B8',
    lineHeight: 18,
    marginBottom: 16,
  },
  installWarningCard: {
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    borderColor: 'rgba(239, 68, 68, 0.2)',
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    marginBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  installWarningText: {
    color: '#FCA5A5',
    fontSize: 13,
    fontWeight: '600',
    flex: 1,
  },
  miniInstallButton: {
    backgroundColor: '#EF4444',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  miniInstallButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  row: {
    flexDirection: 'row',
    marginBottom: 16,
    gap: 12,
  },
  inputCol: {
    flex: 1,
  },
  label: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 6,
    textTransform: 'uppercase',
  },
  input: {
    backgroundColor: '#0F172A',
    borderColor: '#334155',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    color: '#F8FAFC',
    fontSize: 16,
  },
  terminalContainer: {
    backgroundColor: '#020617',
    borderRadius: 10,
    padding: 12,
    marginTop: 6,
  },
  terminalText: {
    color: '#64748B',
    fontSize: 12,
    fontFamily: 'CourierNewPS-BoldMT',
    marginBottom: 4,
  },
  terminalOutput: {
    color: '#38BDF8',
    fontSize: 14,
    fontWeight: '500',
    fontFamily: 'Courier',
  },
});
