import { FC, useState } from 'react';
import Colors from '@/lib/constants/Colors';
import {
  ImageBackground,
  ImageSourcePropType,
  StyleSheet,
  View,
} from 'react-native';
import { Button } from '@/components/ui/Button';
import { Text } from '@/components/ui/CustomText';
import { useNavigation, useRoute } from '@react-navigation/native';
import Filters from '@/components/complex/Filters';

const activeBrlurImage: ImageSourcePropType = require('@/assets/images/blur_active.png');

export const HeaderProviders: FC = () => {
  const navigation = useNavigation<any>();
  const currentRoute = useRoute();
  const routeName = currentRoute.name;
  const [openFilters, setOpenFilters] = useState<boolean>(false);

  const handleFilter = (): void => {
    setOpenFilters(!openFilters);
  };

  if (openFilters) {
    return <Filters onCancel={handleFilter} />;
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
              PROVIDERS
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
              SUPPORT
            </Text>
          </ImageBackground>
        </Button>
      </View>
      <View className="flex-row" style={styles.containerButtons}>
        <Button
          onPress={() => navigation.navigate('welcomeForm')}
          style={[styles.buttons, styles.buttons_simple, styles.buttons_left]}
          shape="square"
          color="white"
          className="items-end">
          <Text fontVariant="medium" color={Colors.black}>
            EDIT ANSWERS
          </Text>
        </Button>
        <Button
          onPress={handleFilter}
          style={[styles.buttons, styles.buttons_simple, styles.buttons_right]}
          shape="square"
          color="white"
          className="items-end">
          <Text fontVariant="medium" color={Colors.black}>
            FILTER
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
