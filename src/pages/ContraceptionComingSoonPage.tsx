import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from '@/components/ui/CustomText';
import ContraceptionLayout from '@/layouts/ContraceptionLayout';

const ContraceptionComingSoonPage = () => {
  return (
    <ContraceptionLayout
      title="Anticonceptivos"
      sectionTitle="Próximamente"
      description="¡Próximamente!"
    >
      <View style={styles.container}>
        <Text style={styles.text}>
          Esta funcionalidad estará disponible pronto...
        </Text>
      </View>
    </ContraceptionLayout>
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

export default ContraceptionComingSoonPage; 