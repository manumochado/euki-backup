import { FC, useContext, useState } from 'react';
import Colors from '@/lib/constants/Colors';
import {
  Alert,
  ImageBackground,
  ImageSourcePropType,
  StyleSheet,
  View,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';

import Filters from '@/components/complex/Filters';
import EditAnswersMenu from '@/components/complex/EditAnswersMenu';
import { Button } from '@/components/ui/Button';
import { Text } from '@/components/ui/CustomText';

import { LocalizationContext } from '@/components/ui/Translations';
import useLocalStorage from '@/lib/hooks/useLocalStorage';

const activeBrlurImage: ImageSourcePropType = require('@/assets/images/blur_active.png');

type HeaderProvidersProps = {
  onFilter?: (filterState: any) => void;
};

export const HeaderProviders: FC<HeaderProvidersProps> = ({ onFilter }) => {
  const { translations } = useContext(LocalizationContext);
  const navigation = useNavigation<any>();
  const currentRoute = useRoute();
  const routeName = currentRoute.name;
  const [openFilters, setOpenFilters] = useState<boolean>(false);

  const { removeStorage } = useLocalStorage();

  const handleOnCancelFilter = (): void => {
    toogleFilter();
  };
  const handleOnFilter = (filterState: any): void => {
    onFilter && onFilter(filterState);
    toogleFilter();
  };

  const toogleFilter = (): void => {
    setOpenFilters(!openFilters);
  };

  const handleOnselectEdit = async (selectedItem: any): Promise<void> => {
    if (selectedItem === 'UPDATE ANSWERS') {
      navigation.navigate('welcomeForm');
    } else if (selectedItem === 'DELETE ANSWERS') {
      Alert.alert(
        'Confirm',
        'Are you sure you want to delete the entered data?',
        [
          {
            text: 'Cancel',
            style: 'cancel',
          },
          {
            text: 'OK',
            onPress: async () => {
              await removeStorage();
              navigation.navigate('welcome');
            },
          },
        ],
      );
    }
  };

  if (openFilters) {
    return (
      <Filters onFilter={handleOnFilter} onCancel={handleOnCancelFilter} />
    );
  }

  return (
    <View>
      <View className="flex-row">
        <Button
          onPress={() => {
            navigation.navigate('providers');
          }}
          style={[
            styles.buttons,
            styles.routerButtons,
            routeName === 'providers' && styles.btnActive,
          ]}
          shape="square"
          color="transparent">
          <ImageBackground
            imageStyle={routeName !== 'providers' && styles.hidden}
            style={styles.bgImage}
            source={activeBrlurImage}
            resizeMode="cover">
            <Text fontVariant="medium" color={Colors.black}>
              {translations.nav_bar_providers.toLocaleUpperCase()}
            </Text>
          </ImageBackground>
        </Button>

        <Button
          onPress={() => {
            navigation.navigate('support');
          }}
          style={[
            styles.buttons,
            styles.routerButtons,
            routeName === 'support' && styles.btnActive,
          ]}
          shape="square"
          color="transparent">
          <ImageBackground
            imageStyle={routeName !== 'support' && styles.hidden}
            style={styles.bgImage}
            source={activeBrlurImage}
            resizeMode="cover">
            <Text fontVariant="medium" color={Colors.black}>
              {translations.nav_bar_support.toLocaleUpperCase()}
            </Text>
          </ImageBackground>
        </Button>
      </View>
      <View className="flex-row" style={styles.containerButtons}>
        <EditAnswersMenu onSelect={handleOnselectEdit} />
        <Button
          onPress={toogleFilter}
          style={[styles.buttons, styles.buttons_simple, styles.buttons_right]}
          shape="square"
          color="white"
          className="items-end">
          <Text fontVariant="medium" color={Colors.black}>
            {translations.nav_bar_filter.toLocaleUpperCase()}
          </Text>
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  containerButtons: {
    borderBottomColor: Colors.black,
    borderBottomWidth: 1,
  },
  buttons: {
    position: 'relative',
    flex: 1,
    height: 48,
  },
  buttons_simple: {
    borderWidth: 0,
  },
  buttons_left: {
    alignItems: 'flex-start',
  },
  buttons_right: {
    alignItems: 'flex-end',
  },
  routerButtons: {
    padding: 0,
    borderBottomWidth: 3,
  },
  btnActive: {
    borderBottomColor: Colors.light.primary,
  },
  bgImage: {
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    width: '100%',
  },
  hidden: {
    display: 'none',
  },
});
