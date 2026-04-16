import {StyleSheet} from 'react-native'
import Colors from '../../utils/colors';
import { horizontalScale, moderateScale } from '../../utils/responsiveSize';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.white
    },
    searchContainer:{
        padding: horizontalScale(10),
        width: "100%",
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center'
    },
    searchInput: {
        borderWidth: 1,
        borderColor: Colors.gray,
        padding: horizontalScale(10),
        margin: horizontalScale(10),
        width: "88%",
    },
    searchIcon : {
        width: horizontalScale(25),
        height: horizontalScale(30),
    },
    productItemContainer: {
        padding: horizontalScale(10), 
        borderBottomWidth: 1, 
        borderBottomColor: Colors.gray
   },
    productImage: {
        width: '100%',
        height: horizontalScale(160),
        borderRadius: horizontalScale(8),
        backgroundColor: Colors.lightGray,
        marginBottom: horizontalScale(10),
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
    addCartButtonView : {
        height: horizontalScale(35),
        width: horizontalScale(100),
        backgroundColor: Colors.black,
        alignItems: 'center',
        justifyContent: 'center',
        alignSelf: "flex-end",
        borderRadius: horizontalScale(5),
        // marginTop: horizontalScale(10)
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
    iconStyle : {
        color: Colors.white,
        fontSize: moderateScale(18),
    },
    quantityText : {
        color: Colors.black,
        fontSize: moderateScale(14),
        fontWeight: '500'
    },
    addCartButtonText : {
        color: Colors.white,
        fontSize: moderateScale(14) 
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
    noDataContainer:{ 
        flex: 1, 
        justifyContent: 'center', 
        alignItems: 'center' 
    },
    noDataText : {
        fontSize: moderateScale(16), 
        color: Colors.black
    },
    sortView : {
        width: "90%",
    },
    sortHeader :{
        width: "100%",
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    sortTitle : {
        fontSize: moderateScale(18),
        fontWeight: 'bold',
        color: Colors.black,
        marginBottom: horizontalScale(15)
    },
    closeButton :{
        height: horizontalScale(40),
        width: horizontalScale(40),
        backgroundColor: Colors.black,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: horizontalScale(50),
    },
    closeIcon : {
        width: horizontalScale(20),
        height: horizontalScale(20),
        color: Colors.white,
        marginLeft: horizontalScale(10)
    },
    sortOptionsContainer :{
        marginTop: horizontalScale(10),
    },
    sortOption: {
        height: horizontalScale(50),
        borderWidth:1,
        borderColor: Colors.gray,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: horizontalScale(10)
    },
    sortOptionText : {
        color: Colors.black,
        fontSize: moderateScale(14)
    }
});