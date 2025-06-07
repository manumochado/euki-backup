import { FC, useCallback } from 'react';
import {
  GestureResponderEvent,
  Pressable,
  StyleSheet,
  View,
  ViewProps,
  NativeModules,
} from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';

import { Text } from '@/components/ui/CustomText';
import Colors from '@/lib/constants/Colors';
import Icon from '@/components/ui/Icon';
import useUserDataLocalStorage from '@/lib/hooks/useUserDataLocalStorage';

type AppHeaderProps = ViewProps & {
  title: string;
  navLink?: string | 'backToNative';
  showBookMark?: boolean;
  icon?: string;
};

const AppHeader: FC<AppHeaderProps> = ({
  title,
  navLink,
  icon = 'arrow-left',
  showBookMark = false,
  ...rest
}) => {
  const navigation = useNavigation<any>();
  const { dataUserDataStorage, saveUserDataStorage, getUserDataStoredData } =
    useUserDataLocalStorage();

  const handleOnClick = (event: GestureResponderEvent) => {
    console.log(event);
  };

  useFocusEffect(
    useCallback(() => {
      getUserDataStoredData();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []),
  );

  const savePrevRoute = async (route: string) => {
    await saveUserDataStorage({
      ...dataUserDataStorage,
      prevRoute: route,
    });
  };

  const goBack = async () => {
    const currentRoute =
      navigation.getState().routes[navigation.getState().routes.length - 1]
        .name;
    await savePrevRoute(currentRoute);
    if (navLink) {
      if (navLink === 'backToNative') {
        console.log('🔍 EukiNavigation:', NativeModules.EukiNavigation);
        console.log('🔍 Métodos disponibles:', Object.keys(NativeModules.EukiNavigation || {}));
        
        if (NativeModules.EukiNavigation?.dismiss) {
          console.log('✅ Llamando a dismiss');
          NativeModules.EukiNavigation.dismiss();
        } else {
          console.log('❌ El método dismiss no está disponible');
          console.log('Módulos nativos disponibles:', Object.keys(NativeModules));
        }
      } else {
        navigation.navigate(navLink, { from: currentRoute });
      }
    } else {
      navigation.pop();
    }
  };

  return (
    <View style={styles.container} {...rest}>
      <Pressable className="flex-row items-center gap-2" onPress={goBack}>
        {icon && <Icon size={18} color={Colors.light.primary} name={icon} />}
        <Text weight={500} color={Colors.light.primary}>
          {title}
        </Text>
      </Pressable>
      <View className="flex-row items-center gap-2">
        <Pressable
          onPress={e => {
            handleOnClick(e);
          }}>
          {/* <Icon color={Colors.light.primary} size={25} name="search" /> */}
        </Pressable>
        {showBookMark && (
          <Pressable
            onPress={e => {
              handleOnClick(e);
            }}>
            <Icon color={Colors.light.primary} size={25} name="book-mark" />
          </Pressable>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 12,
    paddingVertical: 16,
    backgroundColor: Colors.white,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: Colors.black,
  },
});

export { AppHeader };
