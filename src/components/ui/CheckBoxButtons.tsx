import { FC, ReactNode, useEffect, useState } from 'react';
import {
  Pressable,
  View,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import Colors from '@/lib/constants/Colors';
import { Text } from '@/components/ui/CustomText';
import Icon from '@/components/ui/Icon';

type CheckBoxItem = {
  key: string;
  label: string | ReactNode;
  value: string;
};

type CheckBoxProps = {
  options: CheckBoxItem[];
  defaultValues?: string[];
  onChange: (selectedItems: string[]) => void;
  containerStyle?: ViewStyle;
  textStyle?: TextStyle;
};

const CheckBoxButtons: FC<CheckBoxProps> = ({
  options,
  defaultValues = [],
  onChange,
  containerStyle,
  textStyle,
}) => {
  const [selected, setSelected] = useState<string[]>(defaultValues);

  useEffect(() => {
    if (defaultValues.length > 0) {
      setSelected(defaultValues);
    }
  }, [defaultValues]);

  const toggleItem = (value: string) => {
    const updatedSelected = selected.includes(value)
      ? selected.filter(item => item !== value)
      : [...selected, value];

    setSelected(updatedSelected);
    onChange(updatedSelected);
  };

  return (
    <View style={[styles.container, containerStyle]}>
      {options.map(option => {
        const isActive = selected.includes(option.value);
        return (
          <Pressable
            key={option.key}
            onPress={() => toggleItem(option.value)}
            style={[styles.item]}>
            <View style={[styles.checkboxOuter]}>
              {isActive && (
                <View style={styles.checkboxInner}>
                  <Icon color={Colors.white} name="checkmark" />
                </View>
              )}
            </View>
            {typeof option.label === 'string' ? (
              <Text style={[textStyle]}>{option.label}</Text>
            ) : (
              option.label
            )}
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
    marginVertical: 8,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  checkboxOuter: {
    alignItems: 'center',
    borderColor: Colors.light.primary,
    borderWidth: 2,
    height: 20,
    justifyContent: 'center',
    width: 20,
  },
  checkboxInner: {
    alignItems: 'center',
    backgroundColor: Colors.light.primary,
    height: '100%',
    width: '100%',
    justifyContent: 'center',
  },
});

export default CheckBoxButtons;
