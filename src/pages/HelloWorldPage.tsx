import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from '@/components/ui/CustomText';
import { HeaderWithBookmark } from '@/components/ui/HeaderWithBookmark';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppRootShema } from '@/schemas/appRouterShemas';

const BACKGROUND_COLOR = '#ffffff';

type Props = NativeStackScreenProps<AppRootShema, 'HelloWorld'>;

const HelloWorldPage: React.FC<Props> = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <HeaderWithBookmark 
        title="Hello World"
        onBookmarkPress={() => {}}
      />
      <View style={styles.content}>
        <Text style={styles.title}>
          Hello World!
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BACKGROUND_COLOR,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16
  },
  title: {
    fontSize: 24,
    fontFamily: 'System',
    color: '#000000',
  }
});

export default HelloWorldPage; 