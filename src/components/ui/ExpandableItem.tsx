import React, { useContext, useRef, useEffect } from 'react';
import { View, Pressable, StyleSheet, Animated, LayoutAnimation } from 'react-native';
import { Text } from './CustomText';
import { Icon } from '../icons/Icon';
import { IconPaths } from '@/constants/iconPaths';
import { LocalizationContext } from '@/components/ui/Translations';
import { getTranslation } from '@/utils/translations';
import Colors from '@/lib/constants/Colors';

interface ExpandableItemProps {
  title: string;
  content: string | string[];
  isExpanded: boolean;
  onPress: () => void;
  formatContent: (text: string | string[]) => React.ReactNode;
  onLayout?: (event: any) => void;
}

const ExpandableItem = ({ 
  title, 
  content, 
  isExpanded, 
  onPress,
  formatContent,
  onLayout
}: ExpandableItemProps) => {
  const { translations } = useContext(LocalizationContext);
  const animatedHeight = useRef(new Animated.Value(0)).current;
  const viewRef = useRef<View>(null);

  useEffect(() => {
    Animated.timing(animatedHeight, {
      toValue: isExpanded ? 1 : 0,
      duration: 300,
      useNativeDriver: true,
    }).start();

    if (isExpanded && viewRef.current) {
      viewRef.current.measure((x: number, y: number, width: number, height: number, pageX: number, pageY: number) => {
        onLayout?.({ nativeEvent: { layout: { x, y, width, height, pageX, pageY } } });
      });
    }
  }, [isExpanded]);

  const getTranslatedContent = () => {
    if (Array.isArray(content)) {
      return content.map(key => getTranslation(translations, key)).join('\n\n');
    }
    return getTranslation(translations, content);
  };

  return (
    <View ref={viewRef}>
      <Pressable
        style={[
          styles.item,
          isExpanded && styles.itemExpanded
        ]}
        onPress={onPress}
      >
        <View style={styles.itemContent}>
          <Text style={styles.itemTitle} numberOfLines={2}>
            {getTranslation(translations, title)}
          </Text>
        </View>
        {isExpanded ? (
          <Pressable 
            style={styles.bookmarkButton}
            hitSlop={8}
          >
            <Icon 
              path={IconPaths.bookmark}
              size={20}
              color={Colors.light.primary}
            />
          </Pressable>
        ) : (
          <Icon 
            path={IconPaths.down}
            size={20} 
            color="#4A3880"
          />
        )}
      </Pressable>
      {isExpanded && content && (
        <Animated.View 
          style={[
            styles.expandedContent,
            {
              opacity: animatedHeight,
              transform: [{
                translateY: animatedHeight.interpolate({
                  inputRange: [0, 1],
                  outputRange: [50, 0]
                })
              }]
            }
          ]}
        >
          {formatContent(getTranslatedContent())}
        </Animated.View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    minHeight: 72,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.15)',
    backgroundColor: '#fff',
  },
  itemExpanded: {
    borderBottomWidth: 0,
  },
  itemContent: {
    flex: 1,
    justifyContent: 'center',
  },
  itemTitle: {
    fontSize: 16,
    color: '#4A3880',
    marginRight: 16,
    lineHeight: 20,
  },
  bookmarkButton: {
    padding: 4,
  },
  expandedContent: {
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.15)',
  },
  paragraphText: {
    fontSize: 15,
    color: '#333333',
    lineHeight: 24,
    marginBottom: 8,
  }
});

export default ExpandableItem; 