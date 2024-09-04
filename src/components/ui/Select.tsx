import Colors from '@/lib/constants/Colors';
import { useState, FC } from 'react';
import {
  View,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ListRenderItemInfo,
  ViewStyle,
} from 'react-native';
import { Text } from '@/components/ui/CustomText';
import Icon from './Icon';

export type OptionType = {
  label: string;
  value: string;
};

type SelectProps = {
  placeholder?: string;
  options: OptionType[];
  containerStyle?: ViewStyle;
  onChange?: (value: OptionType) => void;
};

const Select: FC<SelectProps> = (props: SelectProps) => {
  const {
    options,
    onChange,
    containerStyle,
    placeholder = 'Select a range',
  } = props;
  const [selectedOption, setSelectedOption] = useState<OptionType | null>(null);
  const [isDropdownVisible, setDropdownVisible] = useState<boolean>(false);

  const handleOptionSelect = (option: OptionType) => {
    setSelectedOption(option);
    onChange && onChange(option);
    setDropdownVisible(false);
  };

  return (
    <View style={[styles.container, containerStyle]}>
      <TouchableOpacity
        style={styles.selectButton}
        onPress={() => setDropdownVisible(!isDropdownVisible)}>
        <Text style={styles.selectText}>
          {selectedOption ? selectedOption.label : placeholder}
        </Text>
        <Icon
          color={Colors.light.primary}
          size={16}
          name={isDropdownVisible ? 'carrot-up' : 'carrot-down'}
        />
      </TouchableOpacity>

      {isDropdownVisible && (
        <View style={styles.dropdown}>
          <FlatList
            style={styles.dropdownList}
            data={options}
            keyExtractor={item => item.value}
            renderItem={({ item }: ListRenderItemInfo<OptionType>) => (
              <TouchableOpacity
                style={styles.option}
                onPress={() => handleOptionSelect(item)}>
                <Text style={styles.optionText}>{item.label}</Text>
              </TouchableOpacity>
            )}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    zIndex: 500,
  },
  selectButton: {
    padding: 12,
    backgroundColor: `${Colors.light.primary}1A`,
    borderWidth: 1,
    borderColor: Colors.light.primary,
    borderRadius: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  selectText: {
    fontSize: 16,
    fontWeight: 600,
  },
  dropdown: {
    marginTop: -1,
    borderWidth: 1,
    borderColor: Colors.light.primary,
    backgroundColor: Colors.white,
    position: 'absolute',
    top: '100%',
    left: 0,
    width: '100%',
  },
  dropdownList: {
    flex: 1,
  },
  option: {
    padding: 12,
  },
  optionText: {
    color: Colors.light.primary,
    fontSize: 16,
    fontWeight: 500,
  },
});

export default Select;
