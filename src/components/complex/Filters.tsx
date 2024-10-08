import { FC, useContext, useState } from 'react';
import { View, StyleSheet, Pressable, ScrollView } from 'react-native';

import Colors from '@/lib/constants/Colors';

import { Text } from '@/components/ui/CustomText';
import { ExpandedText } from '@/components/ui/ExpandedText';
import CheckBoxButtons from '@/components/ui/CheckBoxButtons';
import { Button } from '@/components/ui/Button';
import Select from '@/components/ui/Select';
import { LocalizationContext } from '@/components/ui/Translations';

import {
  GetAbortionTypeOptions,
  GetModelOfCareOptions,
  GetNotesOptions,
  GetstatesOptions,
} from '@/lib/utils/FilterOptions';

export type FiltersProps = {
  onCancel?: () => void;
  onFilter?: () => void;
};

const Filters: FC<FiltersProps> = props => {
  const { onCancel, onFilter } = props;
  const { translations } = useContext(LocalizationContext);

  const handleOnCancel = (): void => {
    onCancel && onCancel();
  };

  const handleOnFilter = (): void => {
    console.log({
      abortionTypeOptions,
      modelOfCareOptions,
      notesValue,
    });
    onFilter && onFilter();
  };

  const [abortionTypeOptions, setabortionTypeOptions] = useState<
    string[] | undefined
  >();
  const handleOnSelectAbortionType = (value: string[]): void => {
    setabortionTypeOptions(value);
  };

  const [modelOfCareOptions, setModelOfCareOptions] = useState<
    string[] | undefined
  >();
  const handleOnSelectModelOfCareOptions = (value: string[]): void => {
    setModelOfCareOptions(value);
  };

  const [notesValue, setNotesValue] = useState<string[] | undefined>();
  const handleOnSelectNotes = (value: string[]): void => {
    setNotesValue(value);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={handleOnCancel}>
          <Text fontVariant="medium" size={12}>
            {translations.cancel}
          </Text>
        </Pressable>
      </View>
      <ScrollView>
        <View style={styles.body}>
          <View>
            <Text weight={'bold'} size={20}>
              {translations.nav_bar_providers}
            </Text>

            <View className="pl-5">
              <View className="mt-4">
                <ExpandedText
                  labelProps={{ style: styles.labelExpanded }}
                  icon={{ size: 20 }}
                  label={translations['filter_header_abortion type']}>
                  <CheckBoxButtons
                    onChange={handleOnSelectAbortionType}
                    options={GetAbortionTypeOptions(translations)}
                  />
                </ExpandedText>
              </View>
            </View>

            <View className="pl-5">
              <View className="mt-4">
                <ExpandedText
                  labelProps={{ style: styles.labelExpanded }}
                  icon={{ size: 20 }}
                  label={translations['filter_header_model of care']}>
                  <CheckBoxButtons
                    onChange={handleOnSelectModelOfCareOptions}
                    options={GetModelOfCareOptions(translations)}
                  />
                </ExpandedText>
              </View>
            </View>
          </View>

          <View className="mt-8">
            <Text weight={'bold'} size={20}>
              {translations.nav_bar_support}
            </Text>
          </View>

          <View className="mt-8">
            <Text weight={'bold'} size={20}>
              {translations.filter_header_state}
            </Text>
            <View className="pl-5">
              <View className="mt-4">
                <Select options={GetstatesOptions()} />
              </View>
            </View>
          </View>

          <View className="mt-8">
            <Text weight={'bold'} size={20}>
              {translations.filter_header_notes}
            </Text>
            <View className="pl-5">
              <View className="mt-4">
                <ExpandedText
                  labelProps={{ style: styles.labelExpanded }}
                  icon={{ size: 20 }}
                  label={translations.filter_header_my_notes}>
                  <CheckBoxButtons
                    onChange={handleOnSelectNotes}
                    options={GetNotesOptions(translations)}
                  />
                </ExpandedText>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <View>
          <Button onPress={handleOnFilter}>
            <Text color={Colors.white}>SHOW RESULTS</Text>
          </Button>
        </View>
        <View className="mt-4">
          <Button color="transparent">
            <Text color={Colors.black}>CREAR ALL</Text>
          </Button>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    height: '100%',
    left: 0,
    position: 'absolute',
    top: 0,
    width: '100%',
    zIndex: 1000,
    padding: 16,
  },
  header: {
    justifyContent: 'flex-end',
    flexDirection: 'row',
  },
  body: {
    padding: 16,
  },
  footer: {
    padding: 16,
  },
  labelExpanded: {
    fontSize: 20,
  },
});

export default Filters;
