import React, { ReactNode } from 'react';
import { View, ViewStyle, Platform } from 'react-native';

interface AndroidStableContainerProps {
  children: ReactNode;
  style?: ViewStyle;
}

/**
 * AndroidStableContainer - Aplica estilos específicos para Android
 * para reducir parpadeos sin cambiar la estructura del componente
 */
export const AndroidStableContainer: React.FC<AndroidStableContainerProps> = ({
  children,
  style,
}) => {
  // Solo aplicar optimizaciones en Android
  const androidOptimizedStyle: ViewStyle = Platform.OS === 'android' ? {
    // Evitar que el contenedor se redimensione automáticamente
    flexShrink: 0,
    // Usar hardware acceleration
    opacity: 1,
    // Evitar animaciones automáticas
    transform: [{ translateX: 0 }, { translateY: 0 }],
  } : {};

  return (
    <View style={[style, androidOptimizedStyle]}>
      {children}
    </View>
  );
};

export default AndroidStableContainer; 