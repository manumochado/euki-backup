import Colors from '@/lib/constants/Colors';
import { useState, FC } from 'react';
import {
  View,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ListRenderItemInfo,
} from 'react-native';
import { Text } from '@/components/ui/CustomText';

type Option = {
  label: string;
  value: string;
};

type SelectProps = {
  options: Option[];
};

const Select: FC<SelectProps> = ({ options }) => {
  const [selectedOption, setSelectedOption] = useState<Option | null>(null);
  const [isDropdownVisible, setDropdownVisible] = useState<boolean>(false);

  const handleOptionSelect = (option: Option) => {
    setSelectedOption(option);
    setDropdownVisible(false);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.selectButton}
        onPress={() => setDropdownVisible(!isDropdownVisible)}>
        <Text style={styles.selectText}>
          {selectedOption ? selectedOption.label : 'Select a range'}
        </Text>
      </TouchableOpacity>

      {isDropdownVisible && (
        <View style={styles.dropdown}>
          <FlatList
            data={options}
            keyExtractor={item => item.value}
            renderItem={({ item }: ListRenderItemInfo<Option>) => (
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
  },
  selectText: {
    fontSize: 16,
    fontWeight: 600,
  },
  dropdown: {
    zIndex: 600,
    marginTop: -1,
    top: '100%',
    width: '100%',
    position: 'absolute',
    borderWidth: 1,
    borderColor: Colors.light.primary,
    maxHeight: 165,
    overflow: 'scroll',
    backgroundColor: Colors.white,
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
