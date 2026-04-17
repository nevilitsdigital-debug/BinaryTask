import { StyleSheet } from 'react-native';
import Colors from '../../utils/colors';
import { horizontalScale, moderateScale } from '../../utils/responsiveSize';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  scrollContent: {
    paddingHorizontal: horizontalScale(16),
    paddingBottom: horizontalScale(72),
  },
  sectionTitle: {
    fontSize: moderateScale(18),
    fontWeight: '700',
    color: Colors.black,
    marginTop: horizontalScale(16),
    marginBottom: horizontalScale(10),
  },
  sectionSubtitle: {
    fontSize: moderateScale(13),
    color: Colors.darkGray,
    marginBottom: horizontalScale(12),
  },
  cartItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: horizontalScale(12),
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderGray,
  },
  cartThumb: {
    width: horizontalScale(56),
    height: horizontalScale(56),
    borderRadius: horizontalScale(8),
    backgroundColor: Colors.lightGray,
  },
  cartItemBody: {
    flex: 1,
    marginLeft: horizontalScale(12),
  },
  cartItemTitle: {
    fontSize: moderateScale(14),
    fontWeight: '600',
    color: Colors.black,
  },
  cartItemMeta: {
    fontSize: moderateScale(12),
    color: Colors.darkGray,
    marginTop: horizontalScale(4),
  },
  cartItemLineTotal: {
    fontSize: moderateScale(14),
    fontWeight: '600',
    color: Colors.primary,
  },
  summaryBox: {
    marginTop: horizontalScale(8),
    padding: horizontalScale(14),
    backgroundColor: Colors.lightGray,
    borderRadius: horizontalScale(10),
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: horizontalScale(8),
  },
  summaryLabel: {
    fontSize: moderateScale(14),
    color: Colors.darkGray,
  },
  summaryValue: {
    fontSize: moderateScale(14),
    fontWeight: '600',
    color: Colors.black,
  },
  summaryTotalLabel: {
    fontSize: moderateScale(16),
    fontWeight: '700',
    color: Colors.black,
  },
  summaryTotalValue: {
    fontSize: moderateScale(16),
    fontWeight: '700',
    color: Colors.primary,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.borderGray,
    marginVertical: horizontalScale(10),
  },
  label: {
    fontSize: moderateScale(13),
    fontWeight: '600',
    color: Colors.black,
    marginBottom: horizontalScale(6),
    marginTop: horizontalScale(10),
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.borderGray,
    borderRadius: horizontalScale(8),
    paddingHorizontal: horizontalScale(12),
    paddingVertical: horizontalScale(12),
    fontSize: moderateScale(14),
    color: Colors.black,
    backgroundColor: Colors.white,
  },
  inputError: {
    borderColor: Colors.red,
  },
  errorText: {
    fontSize: moderateScale(12),
    color: Colors.red,
    marginTop: horizontalScale(4),
  },
  rowTwo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  rowTwoItem: {
    flex: 1,
  },
  rowTwoItemSpacer: {
    marginRight: horizontalScale(10),
  },
  submitButton: {
    marginTop: horizontalScale(24),
    backgroundColor: Colors.primary,
    paddingVertical: horizontalScale(14),
    borderRadius: horizontalScale(10),
    alignItems: 'center',
  },
  submitButtonText: {
    color: Colors.white,
    fontSize: moderateScale(16),
    fontWeight: '700',
  },
  emptyCart: {
    padding: horizontalScale(20),
    alignItems: 'center',
  },
  emptyCartText: {
    fontSize: moderateScale(14),
    color: Colors.darkGray,
  },
  successModalInner: {
    alignSelf: 'stretch',
    width: '100%',
    alignItems: 'center',
  },
  successModalTitle: {
    fontSize: moderateScale(18),
    fontWeight: '700',
    color: Colors.black,
    textAlign: 'center',
    marginBottom: horizontalScale(10),
    width: '100%',
  },
  successModalMessage: {
    fontSize: moderateScale(14),
    color: Colors.darkGray,
    textAlign: 'center',
    marginBottom: horizontalScale(20),
    paddingHorizontal: horizontalScale(4),
    width: '100%',
  },
  successModalButton: {
    alignSelf: 'center',
    minWidth: horizontalScale(160),
    backgroundColor: Colors.primary,
    paddingVertical: horizontalScale(12),
    paddingHorizontal: horizontalScale(40),
    borderRadius: horizontalScale(10),
    alignItems: 'center',
  },
  successModalButtonText: {
    color: Colors.white,
    fontSize: moderateScale(16),
    fontWeight: '700',
  },
});

export default styles;
