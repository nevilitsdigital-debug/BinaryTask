import { Text, Modal, View } from 'react-native'
import React from 'react'
import styles from './ModalContainer.styles';

interface ModalProps {  
  onRequestClose?: () => void;
  modalVisible?: boolean;
    children?: React.ReactNode;
}

const ModalContainer:React.FC<ModalProps> = ({ onRequestClose, modalVisible, children }) => {
  return (
    <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={onRequestClose}>
        <View style={styles.centeredView}>
            <View style={styles.modalView}>
                {children}
            </View>
        </View>
    </Modal>
  )
}

export default ModalContainer