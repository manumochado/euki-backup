import React, { useState } from 'react';
import { View, TextInput, Text, TouchableOpacity, FlatList, StyleSheet, SafeAreaView, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { INFO_SECTION_SEARCH_DATA } from './InfoSectionSearchData';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LocalizationContext } from '@/components/ui/Translations';
import { getTranslation } from '@/utils/translations';

const InfoSectionSearchPage = () => {
  const navigation = useNavigation();
  const { translations } = React.useContext(LocalizationContext);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<typeof INFO_SECTION_SEARCH_DATA>([]);
  const [jsonOutput, setJsonOutput] = useState('');

  const handleSearch = (text: string) => {
    setQuery(text);
    if (text.trim() === '') {
      setResults([]);
    } else {
      const filtered = INFO_SECTION_SEARCH_DATA.filter(item => {
        const title = getTranslation(translations, item.titleKey) || '';
        const description = getTranslation(translations, item.descriptionKey) || '';
        const match = title.toLowerCase().includes(text.toLowerCase()) ||
                      description.toLowerCase().includes(text.toLowerCase());
        console.log('[SEARCH]', {
          query: text,
          titleKey: item.titleKey,
          title,
          descriptionKey: item.descriptionKey,
          description,
          match
        });
        return match;
      });
      setResults(filtered);
    }
  };

  // FUNCIÓN PARA GENERAR EL ARRAY DESDE LOS BOOKMARKS Y MOSTRARLO EN UN TEXTINPUT
  const generateSearchDataFromBookmarks = async () => {
    const bookmarksRaw = await AsyncStorage.getItem('euki-bookmarks');
    if (!bookmarksRaw) {
      Alert.alert('No hay bookmarks guardados');
      return;
    }
    const bookmarksObj = JSON.parse(bookmarksRaw);
    const searchData = Object.values(bookmarksObj).map((bookmark: any, idx) => ({
      id: String(idx + 1),
      titleKey: bookmark.title || bookmark.params?.headerTitle || '',
      descriptionKey: bookmark.description || bookmark.params?.descriptionKey || bookmark.params?.description || '',
    }));
    setJsonOutput(JSON.stringify(searchData, null, 2));
  };

  const renderItem = ({ item, index }: any) => {
    const title = getTranslation(translations, item.titleKey);
    const description = getTranslation(translations, item.descriptionKey);
    const hasDescription = !!description;
    const isLast = index === results.length - 1;

    return (
      <View
        style={[
          styles.resultItem,
          !hasDescription && { justifyContent: 'center', height: 80 },
          isLast && { borderBottomWidth: 0.5, borderBottomColor: '#000' }
        ]}
      >
        <Text style={styles.resultTitle}>{title}</Text>
        {hasDescription ? (
          <Text style={styles.resultDescription} numberOfLines={3} ellipsizeMode="clip">
            {description}
          </Text>
        ) : null}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* BOTÓN TEMPORAL PARA GENERAR EL ARRAY */}
      <TouchableOpacity
        style={{ backgroundColor: '#4A3880', padding: 10, margin: 10, borderRadius: 8 }}
        onPress={generateSearchDataFromBookmarks}
      >
        <Text style={{ color: 'white', textAlign: 'center' }}>Generar DATA para InfoSectionSearchData.ts</Text>
      </TouchableOpacity>
      {jsonOutput.length > 0 && (
        <TextInput
          style={{
            height: 300,
            borderColor: '#4A3880',
            borderWidth: 1,
            margin: 10,
            padding: 10,
            color: '#333',
            backgroundColor: '#fafafa',
            fontSize: 13,
          }}
          value={jsonOutput}
          editable
          multiline
          selectTextOnFocus
        />
      )}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.doneText}>DONE</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.searchBarContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search..."
          value={query}
          onChangeText={handleSearch}
        />
      </View>
      <FlatList
        data={results}
        keyExtractor={item => item.id}
        renderItem={({ item, index }) => renderItem({ item, index })}
        contentContainerStyle={styles.resultsList}
        keyboardShouldPersistTaps="handled"
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  doneText: {
    color: '#4A3880',
    fontWeight: 'bold',
    fontSize: 16,
  },
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  searchInput: {
    flex: 1,
    height: 40,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    paddingHorizontal: 12,
    fontSize: 16,
    backgroundColor: '#fafafa',
  },
  resultsList: {
    padding: 0,
  },
  resultItem: {
    borderTopWidth: 0.5,
    borderTopColor: '#000',
    padding: 16,
    paddingRight: 24,
    backgroundColor: '#ffffff',
    flexDirection: 'column',
    minHeight: 60,
  },
  resultTitle: {
    fontFamily: 'SFProText-Regular',
    color: '#4A3880',
    fontWeight: '500',
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'left',
    alignSelf: 'stretch',
  },
  resultDescription: {
    fontFamily: 'SFProText-Regular',
    fontWeight: '400',
    color: '#333',
    fontSize: 14,
    lineHeight: 24,
    paddingBottom: 2,
    paddingRight: 16,
  },
});

export default InfoSectionSearchPage; 