import React from 'react';
import { View, StyleSheet, Pressable, Platform, StatusBar } from 'react-native';
import { Text } from './CustomText';
import { Icon } from '../icons/Icon';
import { IconPaths } from '@/constants/iconPaths';
import Colors from '@/lib/constants/Colors';
import { useNavigation } from '@react-navigation/native';

const BACKGROUND_COLOR = '#ffffff';

interface HeaderWithBookmarkProps {
  title: string;
  onBookmarkPress?: () => void;
}

export const HeaderWithBookmark: React.FC<HeaderWithBookmarkProps> = ({
  title,
  onBookmarkPress,
}) => {
  const navigation = useNavigation();

  return (
    <>
      <StatusBar 
        backgroundColor={BACKGROUND_COLOR}
        barStyle="dark-content"
      />
      <View style={Platform.OS === 'ios' ? styles.headerIos : styles.headerAndroid}>
        <View style={styles.headerLeft}>
          <Pressable 
            onPress={() => navigation.goBack()}
            style={styles.backButton}
            hitSlop={8}
          >
            <Icon 
              path={IconPaths.back}
              size={28}
              color={Colors.light.primary}
            />
          </Pressable>
          <Pressable onPress={() => navigation.goBack()} style={styles.headerTitle}>
            <Text numberOfLines={1} ellipsizeMode="tail">
              {title === 'Menstruación' ? 'Info' : title}
            </Text>
          </Pressable>
        </View>
        <Pressable 
          style={styles.bookmarkButton}
          hitSlop={8}
          onPress={onBookmarkPress}
        >
          <Icon 
            path={IconPaths.bookmark}
            size={28}
            color={Colors.light.primary}
          />
        </Pressable>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  headerIos: {
    height: 40,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: BACKGROUND_COLOR,
    borderBottomWidth: 1.5,
    borderBottomColor: 'rgba(0, 0, 0, 0.15)',
  },
  headerAndroid: {
    paddingTop: 35,
    height: 90,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: BACKGROUND_COLOR,
    borderBottomWidth: 1.5,
    borderBottomColor: 'rgba(0, 0, 0, 0.15)',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 8,
  },
  headerTitle: {
    fontSize: 17,
    fontFamily: 'System',
    color: '#000000',
    flex: 1,
    marginRight: 16,
    marginLeft: -10,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bookmarkButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
}); 