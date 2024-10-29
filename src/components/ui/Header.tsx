import { FC } from 'react';
import {
  GestureResponderEvent,
  Pressable,
  StyleSheet,
  View,
  ViewProps,
  NativeModules,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { Text } from '@/components/ui/CustomText';
import Colors from '@/lib/constants/Colors';
import Icon from '@/components/ui/Icon';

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

  const handleOnClick = (event: GestureResponderEvent) => {
    console.log(event);
  };

  const goBack = () => {
    if (navLink) {
      if (navLink === 'backToNative') {
        NativeModules.EukiNavigation.dismiss();
      } else {
        const currentRoute =
          navigation.getState().routes[navigation.getState().routes.length - 1]
            .name;
        navigation.navigate(navLink, { from: currentRoute });
      }
    } else {
      navigation.goBack();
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
