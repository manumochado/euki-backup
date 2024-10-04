import { FC, useContext } from 'react';
import { StyleSheet, View } from 'react-native';
import SelectDropdown from 'react-native-select-dropdown';
import { Text } from '@/components/ui/CustomText';
import Colors from '@/lib/constants/Colors';
import { LocalizationContext } from '@/components/ui/Translations';

type EditAnswersMenuProps = {
  onSelect: (selectedItem: string, index: number) => void;
};

const EditAnswersMenu: FC<EditAnswersMenuProps> = ({ onSelect }) => {
  const { translations } = useContext(LocalizationContext);
  const editOptions = [
    {
      title: translations.nav_bar_edit_answers_update.toLocaleUpperCase(),
      key: 'UPDATE ANSWERS',
    },
    {
      title: translations.nav_bar_edit_answers_delete.toLocaleUpperCase(),
      key: 'DELETE ANSWERS',
    },
  ];
  return (
    <SelectDropdown
      showsVerticalScrollIndicator={false}
      dropdownStyle={styles.dropdownMenuStyle}
      data={editOptions}
      onSelect={(selectedItem, index) => {
        onSelect(selectedItem.key, index);
      }}
      renderButton={() => {
        return (
          <View style={styles.dropdownButtonStyle}>
            <Text fontVariant="medium" color={Colors.black}>
              {translations.nav_bar_edit_answers.toLocaleUpperCase()}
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
