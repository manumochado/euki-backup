import React from 'react';
import { Text, StyleSheet, TextProps } from 'react-native';

interface SectionTitleProps extends TextProps {
  children: React.ReactNode;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({ children, style, ...props }) => {
  return (
    <Text style={[styles.title, style]} {...props}>
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({
  title: {
    fontFamily: 'SFProText-Regular',
    fontWeight: '400',
    fontSize: 20,
    lineHeight: 30,
    letterSpacing: 0,
    color: '#000000',
  },
});
