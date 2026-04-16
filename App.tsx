import React from 'react';
import { Provider } from "react-redux";
import { persistor, store } from "./src/store/configureStore";
import { PersistGate } from "redux-persist/integration/react";
import FlashMessage from "react-native-flash-message";
import MainNavigation from './src/navigation';

const App = () => {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <MainNavigation />
        <FlashMessage
            titleStyle={{
              marginRight: 10,
              fontSize:16,
            }}
            position="top"
            style={{
              marginTop: 40,
            }}
          />
      </PersistGate>
    </Provider>
  )
}  

export default App;
