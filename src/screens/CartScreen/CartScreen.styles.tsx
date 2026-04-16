import {StyleSheet} from 'react-native'
import { horizontalScale, moderateScale } from '../../utils/responsiveSize';
import Colors from '../../utils/colors';

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContainer: {
    flex: 1,
    padding: horizontalScale(10),
  },
  listContentContainer: {
    flexGrow: 1,
  },
  productBrand : {
        backgroundColor: Colors.lightGray,
        alignSelf: 'flex-start',
        paddingHorizontal: horizontalScale(8),
    },
    productBrandText : {
        color: Colors.black,
        fontSize: moderateScale(12),
        paddingVertical: horizontalScale(4)
    },
  productItemContainer: {
        padding: horizontalScale(10), 
        borderBottomWidth: 1, 
        borderBottomColor: Colors.gray
   },
   productTitle: {
        fontSize: moderateScale(16), 
        fontWeight: 'bold', 
        color:"#000"
   },
   productDescription: {
        fontSize: moderateScale(14), 
        color: Colors.darkGray,
        marginVertical: horizontalScale(5)
    },
    productDetails : {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: "100%"
    },
    productPrice: {
        fontSize: moderateScale(14), 
        color: Colors.black,
        fontWeight: '400'
    },
    productStock :{
        color: Colors.primary,
        fontSize: moderateScale(12),
        marginTop: horizontalScale(5)
    },
    productManageView : {
        width: "100%",
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: horizontalScale(10)
    },
    quantityView :{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: horizontalScale(100),
        marginRight: horizontalScale(10),
        alignSelf: "flex-start",
    },
    plusButton : {
        height: horizontalScale(35),
        width: horizontalScale(35),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: Colors.green,
        borderRadius: horizontalScale(5)
    },
    minusButton : {
        height: horizontalScale(35),
        width: horizontalScale(35),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: Colors.red,
        borderRadius: horizontalScale(5)
    },
    productImage: {
        width: '100%',
        height: horizontalScale(160),
        borderRadius: horizontalScale(8),
        backgroundColor: Colors.lightGray,
        marginBottom: horizontalScale(10),
    },
    iconStyle : {
        color: Colors.white,
        fontSize: moderateScale(18),
    },
    quantityText : {
        color: Colors.black,
        fontSize: moderateScale(14),
        fontWeight: '500'
    },
    addCartButtonView : {
        height: horizontalScale(35),
        width: horizontalScale(150),
        backgroundColor: Colors.red,
        alignItems: 'center',
        justifyContent: 'center',
        alignSelf: "flex-end",
        borderRadius: horizontalScale(5),
        // marginTop: horizontalScale(10)
    },
    addCartButton : {
        height: "100%",
        width: "100%",
        alignItems: 'center',
        justifyContent: 'center'
    },
    addCartButtonText : {
        color: Colors.white,
        fontSize: moderateScale(14) 
    },
    noDataContainer:{ 
        flex: 1, 
        justifyContent: 'center', 
        alignItems: 'center' 
    },
    noDataText : {
        fontSize: moderateScale(16), 
        color: Colors.black
    },
    footerSection: {
      width: '100%',
      backgroundColor: Colors.white,
      borderTopWidth: 1,
      borderTopColor: Colors.gray,
      paddingBottom: horizontalScale(12),
    },
    priceView : {
      width: "100%",
      paddingHorizontal: horizontalScale(16),
      paddingVertical: horizontalScale(14),
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: Colors.white
    },
    checkoutButton: {
      marginHorizontal: horizontalScale(16),
      marginTop: horizontalScale(8),
      paddingVertical: horizontalScale(14),
      borderRadius: horizontalScale(10),
      backgroundColor: Colors.primary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    checkoutButtonDisabled: {
      opacity: 0.45,
    },
    checkoutButtonText: {
      color: Colors.white,
      fontSize: moderateScale(16),
      fontWeight: '700',
    },
    totalPriceLabel: {
      color: Colors.black,
      fontSize: moderateScale(16),
      fontWeight: '600'
    },
    totalPriceValue: {
      color: Colors.primary,
      fontSize: moderateScale(16),
      fontWeight: '700'
    }
});

export default styles;
