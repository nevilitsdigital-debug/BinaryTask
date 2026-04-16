import { StyleSheet } from 'react-native';
import Colors from '../../utils/colors';
import { horizontalScale, moderateScale } from '../../utils/responsiveSize';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  listContent: {
    paddingHorizontal: horizontalScale(12),
    paddingBottom: horizontalScale(24),
  },
  sectionHeader: {
    backgroundColor: Colors.lightGray,
    paddingVertical: horizontalScale(10),
    paddingHorizontal: horizontalScale(12),
    marginTop: horizontalScale(12),
    marginBottom: horizontalScale(6),
    borderRadius: horizontalScale(8),
  },
  sectionHeaderText: {
    fontSize: moderateScale(15),
    fontWeight: '700',
    color: Colors.black,
  },
  orderCard: {
    borderWidth: 1,
    borderColor: Colors.borderGray,
    borderRadius: horizontalScale(10),
    padding: horizontalScale(12),
    marginBottom: horizontalScale(10),
    backgroundColor: Colors.white,
  },
  orderMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: horizontalScale(8),
    paddingBottom: horizontalScale(8),
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderGray,
  },
  orderIdText: {
    fontSize: moderateScale(12),
    color: Colors.darkGray,
  },
  orderTimeText: {
    fontSize: moderateScale(12),
    color: Colors.primary,
    fontWeight: '600',
  },
  orderTotalText: {
    fontSize: moderateScale(14),
    fontWeight: '700',
    color: Colors.black,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: horizontalScale(8),
    borderBottomWidth: 1,
    borderBottomColor: Colors.lightGray,
  },
  itemThumb: {
    width: horizontalScale(48),
    height: horizontalScale(48),
    borderRadius: horizontalScale(8),
    backgroundColor: Colors.lightGray,
  },
  itemBody: {
    flex: 1,
    marginLeft: horizontalScale(10),
  },
  itemTitle: {
    fontSize: moderateScale(13),
    fontWeight: '600',
    color: Colors.black,
  },
  itemMeta: {
    fontSize: moderateScale(12),
    color: Colors.darkGray,
    marginTop: horizontalScale(2),
  },
  itemLineTotal: {
    fontSize: moderateScale(13),
    fontWeight: '600',
    color: Colors.primary,
  },
  addressBlock: {
    marginTop: horizontalScale(8),
    paddingTop: horizontalScale(8),
    borderTopWidth: 1,
    borderTopColor: Colors.borderGray,
  },
  addressLabel: {
    fontSize: moderateScale(11),
    fontWeight: '600',
    color: Colors.darkGray,
    marginBottom: horizontalScale(4),
  },
  addressText: {
    fontSize: moderateScale(12),
    color: Colors.black,
    lineHeight: moderateScale(18),
  },
  emptyWrap: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: horizontalScale(24),
  },
  emptyText: {
    fontSize: moderateScale(15),
    color: Colors.darkGray,
    textAlign: 'center',
  },
});

export default styles;
