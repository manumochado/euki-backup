import { FC } from 'react';
import { StyleSheet, View } from 'react-native';
import SelectDropdown from 'react-native-select-dropdown';
import { convertToSentence } from '@/lib/utils/stringUtils';

import Icon from './Icon';
import { Text } from './CustomText';
import Colors from '@/lib/constants/Colors';

export type DropdownOption = {
  label: string;
  value: string;
};

type DropdownProps = {
  placeholder?: string;
  options: DropdownOption[];
  defaultValue?: DropdownOption;
  onChange?: (value: DropdownOption, index: number) => void;
};

export const DropdownComponent: FC<DropdownProps> = ({
  placeholder = 'Select',
  options = [],
  defaultValue = null,
  onChange,
}) => {
  const handleOnChange = (value: DropdownOption, index: number) => {
    onChange && onChange(value, index);
  };
  return (
    options.length > 0 && (
      <View>
        <SelectDropdown
          defaultValue={defaultValue}
          data={options}
          onSelect={(selectedItem, index) => {
            handleOnChange(selectedItem, index);
          }}
          renderButton={(selectedItem, isOpened) => {
            return (
              <View style={styles.dropdownButtonStyle}>
                {selectedItem && (
                  <Icon
                    name={'checkmark'}
                    style={styles.dropdownButtonIconStyle}
                  />
                )}
                <Text style={styles.dropdownButtonTxtStyle}>
                  {(selectedItem && convertToSentence(selectedItem.label)) ||
                    placeholder}
                </Text>
                <Icon
                  size={18}
                  color={Colors.light.primary}
                  name={isOpened ? 'carrot-up' : 'carrot-down'}
                />
              </View>
            );
          }}
          renderItem={(item, index, isSelected) => {
            return (
              <View
                style={{
                  ...styles.dropdownItemStyle,
                  ...(isSelected && { backgroundColor: '#D2D9DF' }),
                }}>
                {isSelected && (
                  <View className="mr-2">
                    <Icon
                      color={Colors.light.primary}
                      size={16}
                      name="checkmark"
                    />
                  </View>
                )}
                <Text className="flex-1">{convertToSentence(item.label)}</Text>
              </View>
            );
          }}
          showsVerticalScrollIndicator={false}
          dropdownStyle={styles.dropdownMenuStyle}
        />
      </View>
    )
  );
};

const styles = StyleSheet.create({
  dropdownButtonStyle: {
    padding: 12,
    backgroundColor: `${Colors.light.primary}1A`,
    borderWidth: 1,
    borderColor: Colors.light.primary,
    borderRadius: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dropdownButtonTxtStyle: {
    flex: 1,
    fontSize: 18,
    fontWeight: '500',
    color: '#151E26',
  },
  dropdownButtonIconStyle: {
    fontSize: 28,
    marginRight: 8,
  },
  dropdownMenuStyle: {
    backgroundColor: '#E9ECEF',
    borderRadius: 8,
  },
  dropdownItemStyle: {
    width: '100%',
    flexDirection: 'row',
    paddingHorizontal: 12,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 8,
  },
});
