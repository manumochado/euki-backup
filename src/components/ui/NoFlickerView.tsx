import React, { ReactNode, useRef, useState, useCallback } from 'react';
import { View, ViewStyle, LayoutChangeEvent, Platform } from 'react-native';

interface NoFlickerViewProps {
  children: ReactNode;
  style?: ViewStyle;
  contentKey: string; // Clave única para el contenido
}

/**
 * NoFlickerView - Componente que elimina completamente los parpadeos
 * usando posicionamiento absoluto y cache de dimensiones
 */
export const NoFlickerView: React.FC<NoFlickerViewProps> = ({
  children,
  style,
  contentKey,
}) => {
  const [isLayoutStable, setIsLayoutStable] = useState(false);
  const [containerHeight, setContainerHeight] = useState(0);
  const layoutCacheRef = useRef<{ [key: string]: number }>({});

  const onContainerLayout = useCallback((event: LayoutChangeEvent) => {
    const { height } = event.nativeEvent.layout;
    
    // Cachear la altura para este contenido específico
    layoutCacheRef.current[contentKey] = height;
    
    if (!isLayoutStable) {
      setContainerHeight(height);
      setIsLayoutStable(true);
    }
  }, [contentKey, isLayoutStable]);

  // Usar altura cacheada si existe
  const cachedHeight = layoutCacheRef.current[contentKey];
  const finalHeight = cachedHeight || containerHeight;

  return (
    <View 
      style={[
        {
          position: 'relative',
          // Fijar altura para evitar cambios de layout
          height: isLayoutStable ? finalHeight : undefined,
          overflow: 'hidden',
          // Optimizaciones específicas para Android
          ...(Platform.OS === 'android' && {
            // Evitar recálculos de layout
            opacity: 1,
            transform: [{ translateX: 0 }, { translateY: 0 }],
          }),
        },
        style,
      ]}
    >
      {/* Contenido real con posicionamiento absoluto para evitar cambios de layout */}
      <View
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          // Solo mostrar cuando el layout esté estable en Android
          opacity: Platform.OS === 'android' ? (isLayoutStable ? 1 : 0) : 1,
        }}
        onLayout={onContainerLayout}
      >
        {children}
      </View>
      
      {/* En Android, agregar un spacer invisible para medir el layout inicial */}
      {Platform.OS === 'android' && !isLayoutStable && (
        <View
          style={{
            opacity: 0,
            pointerEvents: 'none',
          }}
        >
          {children}
        </View>
      )}
    </View>
  );
};

export default NoFlickerView; 