import React, { ReactNode } from 'react';
import { View, ViewStyle, Platform } from 'react-native';

interface FormContainerProps {
  children: ReactNode;
  style?: ViewStyle;
}

/**
 * FormContainer - Contenedor simple que estabiliza el renderizado
 * Especialmente útil para formularios con contenido dinámico en Android
 */
export const FormContainer: React.FC<FormContainerProps> = ({
  children,
  style,
}) => {
  const containerStyle: ViewStyle = {
    ...style,
    // Optimizaciones básicas para Android
    ...(Platform.OS === 'android' && {
      // Evitar que el contenedor cambie de tamaño bruscamente
      flex: style?.flex || 1,
      // Mejora el renderizado en Android
      overflow: 'hidden',
    }),
  };

  return (
    <View style={containerStyle}>
      {children}
    </View>
  );
};

export default FormContainer; 