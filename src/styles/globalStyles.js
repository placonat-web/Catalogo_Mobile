import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },

  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#F3F4F6',
  },

  loadingText: {
    marginTop: 12,
    color: '#4B5563',
    fontSize: 15,
  },

  errorTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 8,
    textAlign: 'center',
  },

  errorText: {
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 20,
  },

  retryButton: {
    backgroundColor: '#111827',
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 10,
  },

  retryButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },

  loginContainer: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#111827',
  },

  loginCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },

  logo: {
    color: '#2563EB',
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 2,
    marginBottom: 12,
  },

  loginTitle: {
    fontSize: 30,
    fontWeight: '900',
    color: '#111827',
  },

  loginSubtitle: {
    marginTop: 8,
    marginBottom: 24,
    color: '#6B7280',
    lineHeight: 21,
  },

  label: {
    color: '#111827',
    fontWeight: '700',
    marginBottom: 7,
    marginTop: 10,
  },

  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    paddingHorizontal: 14,
    color: '#111827',
    backgroundColor: '#FFFFFF',
  },

  inputError: {
    borderColor: '#DC2626',
  },

  fieldError: {
    color: '#DC2626',
    fontSize: 12,
    marginTop: 5,
  },

  loginButton: {
    backgroundColor: '#2563EB',
    height: 52,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
  },

  disabledButton: {
    opacity: 0.6,
  },

  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },

  demoText: {
    color: '#6B7280',
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'center',
    marginTop: 16,
  },

  header: {
    backgroundColor: '#111827',
    paddingHorizontal: 20,
    paddingTop: 52,
    paddingBottom: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  welcome: {
    color: '#9CA3AF',
    fontSize: 13,
  },

  headerTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '900',
    marginTop: 3,
  },

  logoutButton: {
    borderWidth: 1,
    borderColor: '#6B7280',
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 10,
  },

  logoutText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },

  tabs: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    padding: 8,
  },

  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: 10,
  },

  activeTab: {
    backgroundColor: '#2563EB',
  },

  tabText: {
    color: '#6B7280',
    fontWeight: '700',
  },

  activeTabText: {
    color: '#FFFFFF',
  },

  listContent: {
    padding: 12,
    paddingBottom: 30,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 10,
  },

  categoryList: {
    paddingBottom: 14,
  },

  categoryChip: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 20,
    marginRight: 8,
  },

  categoryChipActive: {
    backgroundColor: '#111827',
    borderColor: '#111827',
  },

  categoryChipText: {
    color: '#4B5563',
    fontSize: 12,
    fontWeight: '700',
  },

  categoryChipTextActive: {
    color: '#FFFFFF',
  },

  columnWrapper: {
    justifyContent: 'space-between',
  },

  productCard: {
    width: '48.5%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginBottom: 12,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },

  productImage: {
    width: '100%',
    height: 145,
    backgroundColor: '#F9FAFB',
  },

  productInfo: {
    padding: 12,
  },

  productTitle: {
    color: '#111827',
    fontSize: 14,
    fontWeight: '800',
    minHeight: 38,
  },

  productCategory: {
    color: '#9CA3AF',
    fontSize: 10,
    marginTop: 5,
    textTransform: 'uppercase',
  },

  productPrice: {
    color: '#111827',
    fontSize: 16,
    fontWeight: '900',
    marginTop: 8,
  },

  discount: {
    color: '#16A34A',
    fontSize: 11,
    fontWeight: '800',
    marginTop: 4,
  },

  emptyBox: {
    padding: 30,
    alignItems: 'center',
  },

  emptyText: {
    color: '#6B7280',
    textAlign: 'center',
  },

  refreshWarning: {
    color: '#B45309',
    fontSize: 12,
    marginBottom: 10,
  },

  detailsContainer: {
    padding: 18,
    paddingBottom: 40,
  },

  detailsImageBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    height: 300,
    overflow: 'hidden',
  },

  detailsImage: {
    width: '90%',
    height: '90%',
  },

  detailsCategory: {
    color: '#2563EB',
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
    marginTop: 20,
  },

  detailsTitle: {
    color: '#111827',
    fontSize: 27,
    fontWeight: '900',
    marginTop: 7,
  },

  detailsDescription: {
    color: '#4B5563',
    lineHeight: 23,
    fontSize: 15,
    marginTop: 12,
  },

  priceBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginTop: 18,
  },

  detailsPrice: {
    color: '#111827',
    fontSize: 27,
    fontWeight: '900',
  },

  detailsDiscount: {
    color: '#16A34A',
    fontWeight: '800',
    marginTop: 5,
  },

  infoRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 12,
  },

  infoCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
  },

  infoLabel: {
    color: '#9CA3AF',
    fontSize: 12,
  },

  infoValue: {
    color: '#111827',
    fontWeight: '800',
    marginTop: 5,
  },
});