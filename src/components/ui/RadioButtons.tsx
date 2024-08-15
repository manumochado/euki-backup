import {
  Pressable,
  View,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { Text } from '@/components/ui/CustomText';

type RadioButtonsItem = {
  key: string;
  label: string;
  value: string;
};

type RadioButtonsProps = {
  options: RadioButtonsItem[];
  activeItem: string;
  onSelectItem: (selectedItem: string) => void;
  containerStyle?: ViewStyle;
  itemStyle?: ViewStyle;
  textStyle?: TextStyle;
};

const RadioButtons = ({
  options,
  activeItem,
  onSelectItem,
  containerStyle,
  itemStyle,
  textStyle,
}: RadioButtonsProps) => {
  return (
    <View style={[styles.container, containerStyle]}>
      {options.map(option => {
        const isActive = activeItem === option.value;

        return (
          <Pressable
            key={option.key}
            onPress={() => onSelectItem(option.value)}
            style={[styles.item, itemStyle]}>
            <View
              style={[
                styles.radioOuter,
                { borderColor: isActive ? '#3b82f6' : '#d1d5db' },
              ]}>
              {isActive && <View style={styles.radioInner} />}
            </View>
            <Text style={[textStyle]}>{option.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    gap: 16,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  radioOuter: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderRadius: 9999,
    width: 20,
    height: 20,
  },
  radioInner: {
    backgroundColor: '#3b82f6',
    borderRadius: 9999,
    width: 16,
    height: 16,
  },
});

export default RadioButtons;
