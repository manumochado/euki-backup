import { Pressable, StyleSheet, View, ViewProps } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { Text } from '@/components/ui/CustomText';
import Colors from '@/lib/constants/Colors';
import Icon from '@/components/ui/Icon';

type AppHeaderProps = ViewProps & {
  title: string;
  navLink?: string;
  icon?: string;
};

const AppHeader = (props: AppHeaderProps) => {
  const { title, navLink, icon = 'arrow-left', ...rest } = props;
  const navigation = useNavigation<any>();

  const handleOnClick = () => {
    if (navLink) {
      navigation.navigate(navLink);
    } else {
      navigation.goBack();
    }
  };
  return (
    <View style={styles.container} {...rest}>
      <Pressable
        className="flex-row items-center gap-2"
        onPress={handleOnClick}>
        {icon && <Icon size={18} color={Colors.light.primary} name={icon} />}
        <Text weight={500} color={Colors.light.primary}>
          {title}
        </Text>
      </Pressable>
      <View className="flex-row items-center gap-2">
        <Pressable onPress={handleOnClick}>
          <Icon color={Colors.light.primary} size={25} name="search" />
        </Pressable>
        <Pressable onPress={handleOnClick}>
          <Icon color={Colors.light.primary} size={25} name="book-mark" />
        </Pressable>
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
