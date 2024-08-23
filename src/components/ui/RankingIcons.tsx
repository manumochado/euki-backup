import { FC } from 'react';
import { View, ViewProps, StyleSheet } from 'react-native';
import Icon from '@/components/ui/Icon';
import Colors from '@/lib/constants/Colors';

export type RankingIconsProps = ViewProps & {
  range?: number;
  value?: number;
  icon?: string;
  colorPrimary?: string;
  colorsecondary?: string;
};

const RankingIcons: FC<RankingIconsProps> = (props: RankingIconsProps) => {
  const {
    range = 5,
    value = 0,
    colorPrimary = Colors.light.secondary,
    colorsecondary = Colors.light.secondaryLight,
    icon = 'dollar-sign',
    ...rest
  } = props;
  const iconsArray = Array.from({ length: range });

  return (
    <View style={[styles.container]} {...rest}>
      {iconsArray.map((_, index) =>
        index < value ? (
          <Icon key={index} name={icon} color={colorPrimary} />
        ) : (
          <Icon key={index} name={icon} color={colorsecondary} />
        ),
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 8,
    flexDirection: 'row',
    gap: 3,
  },
});

export { RankingIcons };
