import { FC } from 'react';
import Colors from '@/lib/constants/Colors';
import { StyleSheet, View } from 'react-native';
import { Button } from '@/components/ui/Button';
import { Text } from '@/components/ui/CustomText';
import { useNavigation } from '@react-navigation/native';

// type HeaderProvidersProps = {
//   progress: number;
//   containerStyle?: ViewStyle;
//   barStyle?: ViewStyle;
// };

export const HeaderProviders: FC = () => {
  const navigation = useNavigation<any>();
  return (
    <View>
      <View style={styles.containerButtons}>
        <Button
          onPress={() => {
            navigation.navigate('providers');
          }}
          style={styles.buttons}
          shape="square"
          color="white">
          <Text fontVariant="medium" color={Colors.black}>
            PROVIDERS
          </Text>
        </Button>
        <Button
          onPress={() => {
            navigation.navigate('support');
          }}
          style={styles.buttons}
          shape="square"
          color="white">
          <Text fontVariant="medium" color={Colors.black}>
            SUPPORT
          </Text>
        </Button>
      </View>
      <View style={styles.containerButtons}>
        <Button
          onPress={() => navigation.navigate('welcome')}
          style={[styles.buttons, styles.buttons_simple, styles.buttons_left]}
          shape="square"
          color="white"
          className="items-end">
          <Text fontVariant="medium" color={Colors.black}>
            EDIT ANSWERS
          </Text>
        </Button>
        <Button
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
    flexDirection: 'row',
    borderBottomColor: Colors.black,
    borderBottomWidth: 1,
  },
  buttons: {
    width: '50%',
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
});
