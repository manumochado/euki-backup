import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  ActivityIndicator,
  Text,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { WebView } from 'react-native-webview';
import { useNavigation } from '@react-navigation/native';

type WebViewPageProps = {
  route: {
    params: {
      url: string;
    };
  };
};

const WebViewPage = ({ route }: WebViewPageProps) => {
  const { url } = route.params;
  const navigation = useNavigation();
  const [loading, setLoading] = useState(true);

  const handleGoBack = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={handleGoBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>{'<'} Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerText}>
          Safe navigation, No data will be saved.
        </Text>
      </View>

      <View style={{ flex: 1 }}>
        {loading && (
          <ActivityIndicator
            color="blue"
            size="large"
            style={styles.loadingIndicator}
          />
        )}
        <WebView
          source={{ uri: url }}
          onLoadStart={() => setLoading(true)}
          onLoadEnd={() => setLoading(false)}
          style={{ flex: 1, opacity: loading ? 0 : 1 }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    height: 60,
    backgroundColor: 'black',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    paddingTop: Platform.OS === 'android' ? 0 : 20,
  },
  backButton: {
    padding: 10,
  },
  backButtonText: {
    fontSize: 18,
    color: '#007AFF',
  },
  headerText: {
    fontSize: 14,
    color: 'white',
    flex: 1,
    textAlign: 'center',
    paddingRight: 40,
  },
  loadingIndicator: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginLeft: -20,
    marginTop: -20,
    zIndex: 2,
  },
});

export default WebViewPage;
