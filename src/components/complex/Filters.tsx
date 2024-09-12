import { FC, useState } from 'react';
import { View, StyleSheet, Pressable, ScrollView } from 'react-native';

import Colors from '@/lib/constants/Colors';
import { USA_STATES } from '@/lib/constants/usaStates';

import { Text } from '@/components/ui/CustomText';
import { ExpandedText } from '@/components/ui/ExpandedText';
import CheckBoxButtons from '@/components/ui/CheckBoxButtons';
import { Button } from '@/components/ui/Button';
import Select from '@/components/ui/Select';

import {
  careOptions,
  costOptions,
  supportOptions,
  notesOptions,
  statesOptions,
} from '@/lib/utils/FilterOptions';

export type FiltersProps = {
  onCancel?: () => void;
  onFilter?: () => void;
};

const Filters: FC<FiltersProps> = props => {
  const { onCancel, onFilter } = props;

  const handleOnCancel = (): void => {
    onCancel && onCancel();
  };

  const handleOnFilter = (): void => {
    console.log({
      costValue,
      careValue,
      supportOptionsValue,
      notesValue,
    });
    onFilter && onFilter();
  };

  const [costValue, setCostValue] = useState<string[] | undefined>();
  const handleOnSelectCost = (value: string[]): void => {
    setCostValue(value);
  };

  const [careValue, setCareValue] = useState<string[] | undefined>();
  const handleOnSelectCare = (value: string[]): void => {
    setCareValue(value);
  };

  const [supportOptionsValue, setSupportOptionsValue] = useState<
    string[] | undefined
  >();
  const handleOnSelectSupportOptions = (value: string[]): void => {
    setSupportOptionsValue(value);
  };

  const [notesValue, setNotesValue] = useState<string[] | undefined>();
  const handleOnSelectNotes = (value: string[]): void => {
    setNotesValue(value);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={handleOnCancel}>
          <Text className="" fontVariant="medium" size={12}>
            CANCEL
          </Text>
        </Pressable>
      </View>
      <ScrollView>
        <View style={styles.body}>
          <View>
            <Text weight={'bold'} size={20}>
              Providers
            </Text>
            <View className="pl-5">
              <View className="mt-4">
                <ExpandedText
                  labelProps={{ style: styles.labelExpanded }}
                  icon={{ size: 20 }}
                  label="Cost">
                  <CheckBoxButtons
                    onChange={handleOnSelectCost}
                    options={costOptions}
                  />
                </ExpandedText>
              </View>
              <View className="mt-4">
                <ExpandedText
                  labelProps={{ style: styles.labelExpanded }}
                  icon={{ size: 20 }}
                  label="Model of care">
                  <CheckBoxButtons
                    onChange={handleOnSelectCare}
                    options={careOptions}
                  />
                </ExpandedText>
              </View>
            </View>
          </View>

          <View className="mt-8">
            <Text weight={'bold'} size={20}>
              Support
            </Text>
            <View className="pl-5">
              <View className="mt-4">
                <ExpandedText
                  labelProps={{ style: styles.labelExpanded }}
                  icon={{ size: 20 }}
                  label="Support options">
                  <CheckBoxButtons
                    onChange={handleOnSelectSupportOptions}
                    options={supportOptions}
                  />
                </ExpandedText>
              </View>
            </View>
          </View>

          <View className="mt-8">
            <Text weight={'bold'} size={20}>
              State
            </Text>
            <View className="pl-5">
              <View className="mt-4">
                <Select options={statesOptions} />
              </View>
            </View>
          </View>

          <View className="mt-8">
            <Text weight={'bold'} size={20}>
              Notes
            </Text>
            <View className="pl-5">
              <View className="mt-4">
                <ExpandedText
                  labelProps={{ style: styles.labelExpanded }}
                  icon={{ size: 20 }}
                  label="My notes">
                  <CheckBoxButtons
                    onChange={handleOnSelectNotes}
                    options={notesOptions}
                  />
                </ExpandedText>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <View>
          <Button>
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
