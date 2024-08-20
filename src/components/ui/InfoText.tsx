import { FC, useState } from 'react';
import { Text, CustomTextProps } from './CustomText';
import { Pressable, View, StyleSheet } from 'react-native';
import Icon from '@/components/ui/Icon';
import Colors from '@/lib/constants/Colors';

export type InfoTextProps = CustomTextProps & {
  label: string;
};

const InfoText: FC<InfoTextProps> = (props: InfoTextProps) => {
  const { label, children, ...rest } = props;

  const [isExpanded, setIsExpanded] = useState(false);

  const handleClick = (): void => {
    setIsExpanded(!isExpanded);
  };

  return (
    <View>
      <Pressable style={styles.pressable} onPress={handleClick}>
        <Text {...rest}>{children}</Text>
        <Text {...rest}>
          <Icon
            color={Colors.light.primary}
            name={isExpanded ? 'info-fill' : 'info'}
            size={36}
          />
        </Text>
      </Pressable>
      {isExpanded && <Text size={16}>{label}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  pressable: {
    maxWidth: '94%',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
});

export { InfoText };
