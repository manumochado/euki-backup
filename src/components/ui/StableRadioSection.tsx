import React, { useState, useRef, useCallback, ReactNode, useMemo } from 'react';
import { View, ViewStyle, LayoutChangeEvent, Platform, Dimensions } from 'react-native';

interface StableRadioSectionProps {
  children: ReactNode;
  style?: ViewStyle;
  sectionKey: string; // Clave única para identificar la sección
}

/**
 * StableRadioSection - Mantiene estables las secciones de radio buttons
 * Previene que el contenido se mueva cuando aparecen/desaparecen elementos
 */
export const StableRadioSection: React.FC<StableRadioSectionProps> = ({
  children,
  style,
  sectionKey,
}) => {
  const [layoutCache, setLayoutCache] = useState<{ [key: string]: { width: number; height: number } }>({});
  const [isFirstRender, setIsFirstRender] = useState(true);
  const contentRef = useRef<View>(null);

  const onLayout = useCallback((event: LayoutChangeEvent) => {
    const { width, height } = event.nativeEvent.layout;
    
    // Cache del layout para esta sección específica
    setLayoutCache(prev => ({
      ...prev,
      [sectionKey]: { width, height }
    }));
    
    if (isFirstRender) {
      setIsFirstRender(false);
    }
  }, [sectionKey, isFirstRender]);

  // Usar dimensiones cacheadas si existen
  const cachedLayout = layoutCache[sectionKey];
  
  const containerStyle: ViewStyle = useMemo(() => ({
    ...style,
    // Solo aplicar dimensiones fijas después del primer layout
    ...(cachedLayout && !isFirstRender && {
      minHeight: cachedLayout.height,
      width: cachedLayout.width,
    }),
    // Optimizaciones para Android
    ...(Platform.OS === 'android' && {
      overflow: 'hidden',
      // Evitar que el contenido se redimensione
      flexShrink: 0,
    }),
  }), [style, cachedLayout, isFirstRender]);

  return (
    <View 
      ref={contentRef}
      style={containerStyle} 
      onLayout={onLayout}
    >
      <View style={{ 
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        // Permitir que el contenido real defina la altura
        opacity: isFirstRender ? 0.01 : 1,
        ...(Platform.OS === 'android' && {
          // Evitar animaciones automáticas en Android
          transform: [{ translateX: 0 }, { translateY: 0 }],
        }),
      }}>
        {children}
      </View>
      
      {/* Spacer invisible para mantener el espacio reservado */}
      {cachedLayout && !isFirstRender && (
        <View style={{ 
          height: cachedLayout.height,
          width: cachedLayout.width,
          opacity: 0,
          pointerEvents: 'none',
        }} />
      )}
    </View>
  );
};

export default StableRadioSection; 