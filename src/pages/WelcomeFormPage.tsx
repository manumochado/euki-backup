import React, { FC } from 'react';
import { StyleSheet, View, StatusBar, Platform } from 'react-native';
import { NavigationProp, ParamListBase } from '@react-navigation/native';

import InitialForm from '@/components/complex/initialForm/InitialForm';
import Colors from '@/lib/constants/Colors';
import { useFetchProvidersAndTeleProviders } from '@/adapters/providersAdapters';

type WelcomeFormPageProps = {
  navigation: NavigationProp<ParamListBase>;
};

const WelcomeFormPage: FC<WelcomeFormPageProps> = ({ navigation }) => {
  // Iniciamos la carga mientras el usuario llena el formulario
  useFetchProvidersAndTeleProviders();

  const onCancel = (): void => {
    navigation.navigate('welcome');
  };
  const onNotNow = (): void => {
    navigation.navigate('providers');
  };
  return (
    <>
      <StatusBar 
        backgroundColor={Colors.black}
        barStyle={Platform.OS === 'ios' ? 'dark-content' : 'light-content'}
      />
      <View style={stylesWelcomeFormPage.container}>
        <InitialForm onNotNow={onNotNow} onCancel={onCancel} />
      </View>
    </>
  );
};

const stylesWelcomeFormPage = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    flex: 1,
  },
});

export default WelcomeFormPage;
