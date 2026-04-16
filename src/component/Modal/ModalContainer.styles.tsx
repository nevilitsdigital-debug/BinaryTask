import { StyleSheet } from "react-native";
import { horizontalScale } from "../../utils/responsiveSize";
import Colors from "../../utils/colors";

const styles = StyleSheet.create({
    centeredView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    modalView: {
        margin: horizontalScale(20),
        backgroundColor: Colors.white,
        borderRadius: horizontalScale(20),
        padding: horizontalScale(15),
        alignItems: 'center',
        shadowColor: Colors.black,
        shadowOffset: {
            width: 0,
            height: horizontalScale(2),
        },
        shadowOpacity: 0.25,
        shadowRadius: horizontalScale(4),
        elevation: 5,
    },
})

export default styles;