import { FC } from 'react';
import { StyleSheet, View } from 'react-native';
import SelectDropdown from 'react-native-select-dropdown';
import { Text } from '@/components/ui/CustomText';
import Colors from '@/lib/constants/Colors';

const emojisWithIcons = [
  { title: 'UPDATE ANSWERS' },
  { title: 'DELETE ANSWERS' },
];

type EditAnswersMenuProps = {
  onSelect: (selectedItem: string, index: number) => void;
};

const EditAnswersMenu: FC<EditAnswersMenuProps> = ({ onSelect }) => {
  return (
    <SelectDropdown
      showsVerticalScrollIndicator={false}
      dropdownStyle={styles.dropdownMenuStyle}
      data={emojisWithIcons}
      onSelect={(selectedItem, index) => {
        onSelect(selectedItem, index);
      }}
      renderButton={() => {
        return (
          <View style={styles.dropdownButtonStyle}>
            <Text fontVariant="medium" color={Colors.black}>
              EDIT ANSWERS
            </Text>
          </View>
        );
      }}
      renderItem={item => {
        return (
          <View
            style={{
              ...styles.dropdownItemStyle,
            }}>
            <Text size={12}>{item.title}</Text>
          </View>
        );
      }}
    />
  );
};

const styles = StyleSheet.create({
  dropdownButtonStyle: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.white,
    padding: 12,
  },
  dropdownMenuStyle: {
    marginLeft: 10,
  },
  dropdownItemStyle: {
    padding: 12,
  },
});

export default EditAnswersMenu;
