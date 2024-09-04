import { FC, useState } from 'react';
import { Text, CustomTextProps } from './CustomText';
import { Pressable, View, StyleSheet, ViewProps } from 'react-native';
// import { IconProps } from 'react-native-vector-icons/Icon';
import Icon from '@/components/ui/Icon';
import Colors from '@/lib/constants/Colors';

type defaultIconsTypes = {
  icon?: string;
  iconExpanded?: string;
  color?: string;
  size?: number;
};

const defaultIcons: defaultIconsTypes = {
  icon: 'carrot-down',
  iconExpanded: 'carrot-up',
  color: Colors.light.primary,
  size: 36,
};

export type ExpandedTextProps = ViewProps & {
  label: string;
  labelProps?: CustomTextProps;
  isAbsoluteContent?: boolean;
  icon?: defaultIconsTypes;
};

const ExpandedText: FC<ExpandedTextProps> = (props: ExpandedTextProps) => {
  const {
    label,
    labelProps = {},
    isAbsoluteContent = false,
    children,
    style,
    icon,
    ...rest
  } = props;

  const { style: labelStyle, ...restLabelProps } = labelProps;

  const iconProps = { ...defaultIcons, ...icon };
  const { icon: iconName, iconExpanded, ...restIconProps } = iconProps;

  const [isExpanded, setIsExpanded] = useState(false);

  const handleClick = (): void => {
    setIsExpanded(!isExpanded);
  };

  return (
    <View style={[styles.container, style]} {...rest}>
      <Pressable style={[styles.pressable]} onPress={handleClick}>
        <Text style={[styles.title, labelStyle]} {...restLabelProps}>
          {label}
        </Text>
        <Icon
          name={isExpanded ? `${iconExpanded}` : `${iconName}`}
          {...restIconProps}
        />
      </Pressable>
      {isExpanded && (
        <View style={[isAbsoluteContent && styles.isAbsoluteContent]}>
          {children}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  pressable: {
    display: 'flex',
    flexDirection: 'row',
    gap: 16,
  },
  title: {
    flex: 1,
  },
  isAbsoluteContent: {
    position: 'absolute',
    top: '100%',
  },
});

export { ExpandedText };
