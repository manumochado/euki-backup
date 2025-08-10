import React, { useState, useRef, useCallback, ReactNode } from 'react';
import { View, ViewStyle, LayoutChangeEvent, Platform } from 'react-native';

interface StableViewProps {
  children: ReactNode;
  style?: ViewStyle;
  minHeight?: number;
  preserveLayout?: boolean;
}

/**
 * StableView - Componente que previene parpadeos manteniendo dimensiones estables
 * Especialmente útil en Android donde los re-renders causan parpadeos
 */
export const StableView: React.FC<StableViewProps> = ({
  children,
  style,
  minHeight = 0,
  preserveLayout = true,
}) => {
  const [layoutMeasured, setLayoutMeasured] = useState(false);
  const [stableHeight, setStableHeight] = useState(minHeight);
  const [stableWidth, setStableWidth] = useState<number | undefined>(undefined);
  const initialLayoutRef = useRef<{ width: number; height: number } | null>(null);

  const onLayout = useCallback((event: LayoutChangeEvent) => {
    const { width, height } = event.nativeEvent.layout;
    
    // Solo establecer dimensiones estables la primera vez
    if (!layoutMeasured && preserveLayout) {
      setStableHeight(Math.max(height, minHeight));
      setStableWidth(width);
      initialLayoutRef.current = { width, height };
      setLayoutMeasured(true);
    } else if (!preserveLayout) {
      // Si no preservamos layout, permitir cambios
      setStableHeight(Math.max(height, minHeight));
      setStableWidth(width);
    }
  }, [layoutMeasured, minHeight, preserveLayout]);

  // Estilo base con dimensiones estables
  const stableStyle: ViewStyle = {
    ...style,
    ...(layoutMeasured && preserveLayout && {
      height: stableHeight,
      width: stableWidth,
      overflow: 'hidden', // Evitar overflow durante transiciones
    }),
    // En Android, agregar optimizaciones adicionales
    ...(Platform.OS === 'android' && {
      renderToHardwareTextureAndroid: true,
      shouldRasterizeIOS: false,
    }),
  };

  return (
    <View style={stableStyle} onLayout={onLayout}>
      {children}
    </View>
  );
};

export default StableView; 