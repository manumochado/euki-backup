import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from '@/components/ui/CustomText';
import MenstruationLayout from '@/layouts/MenstruationLayout';

const ComingSoonPage = () => {
  return (
    <MenstruationLayout
      title="Product Quiz"
      sectionTitle="Product Quiz"
      description="Coming Soon!"
    >
      <View style={styles.container}>
        <Text style={styles.text}>
          This feature will be available soon...
        </Text>
      </View>
    </MenstruationLayout>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20
  },
  text: {
    fontSize: 18,
    textAlign: 'center',
    color: '#4A3880'
  }
});

export default ComingSoonPage; 