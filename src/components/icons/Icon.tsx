import React from 'react';
import Svg, { Path, SvgProps } from 'react-native-svg';
import Colors from '@/lib/constants/Colors';

interface IconProps extends SvgProps {
  path: string;
  size?: number;
  color?: string;
}

export const Icon: React.FC<IconProps> = ({ 
  path,
  size = 24,
  color = Colors.light.primary,
  ...props 
}) => {
  return (
    <Svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24"
      {...props}
    >
      <Path
        d={path}
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </Svg>
  );
}; 