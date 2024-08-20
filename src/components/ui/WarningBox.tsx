import { FC } from 'react';
import { Text } from './CustomText';
import { View, ViewProps, StyleSheet } from 'react-native';
import Colors from '@/lib/constants/Colors';

export type WarningBoxProps = ViewProps & {
  title?: string;
};

const WarningBox: FC<WarningBoxProps> = (props: WarningBoxProps) => {
  const { title, children, ...rest } = props;

  return (
    <View style={styles.container} {...rest}>
      {title && <Text style={styles.title}>{title}</Text>}
      <View style={styles.content}>{children}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.light.warningYellowLight,
    padding: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 400,
    textAlign: 'center',
  },
  content: {
    paddingTop: 5,
  },
});

export { WarningBox };
