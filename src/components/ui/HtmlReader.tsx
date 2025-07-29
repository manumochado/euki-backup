import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import HTMLView from 'react-native-htmlview';
import { useNavigation } from '@react-navigation/native';

interface HtmlRenderProps {
  htmlText: string;
  style?: any;
}

function splitContentAndSource(text: string) {
  if (!text) return { content: '', source: null };
  const lines = text.split('\n');
  const fuenteIndex = lines.findIndex(line =>
    line.trim().toLowerCase().startsWith('fuente:') ||
    line.trim().toLowerCase().startsWith('source:')
  );
  if (fuenteIndex !== -1) {
    return {
      content: lines.slice(0, fuenteIndex).join('\n').trim(),
      source: lines.slice(fuenteIndex).join('\n').trim()
    };
  }
  return { content: text, source: null };
}

export const HtmlRender: React.FC<HtmlRenderProps> = ({ 
  htmlText, 
  style,
}) => {
  const navigation = useNavigation();

  const handleInternalLinkPress = (route: string) => {
    console.log('🔗 Enlace interno detectado:', route);
    
    // Mapear enlaces internos a rutas de la app
    switch (route.toLowerCase()) {
      case 'recursos':
      case 'resources':
        console.log('📍 Navegando a Resources');
        (navigation as any).navigate('Resources');
        break;
      case 'infosection':
      case 'info_section':
        console.log('📍 Navegando a InfoSection');
        (navigation as any).navigate('InfoSection');
        break;
      case 'abortionsection':
      case 'abortion_section':
        console.log('📍 Navegando a AbortionSection');
        (navigation as any).navigate('AbortionSection');
        break;
      case 'menstruation':
        console.log('📍 Navegando a Menstruation');
        (navigation as any).navigate('Menstruation');
        break;
      case 'contraception':
        console.log('📍 Navegando a Contraception');
        (navigation as any).navigate('Contraception');
        break;
      case 'support':
        console.log('📍 Navegando a support');
        (navigation as any).navigate('support');
        break;
      default:
        console.log('❌ Ruta no encontrada, abriendo WebView:', route);
        // Si no es una ruta conocida, tratar como enlace externo
        (navigation as any).navigate('WebViewPage', { url: route });
        break;
    }
  };

  const processHtmlWithBullets = (htmlText: string) => {
    if (!htmlText) return '';
    
    let processedText = htmlText
      .replace(/\\n-/g, '\n<li>')
      .replace(/\\n/g, '\n');
    
    const lines = processedText.split('\n');
    const processedLines = lines
      .map((line, index) => {
        const trimmedLine = line.trim();
        
        // Preservar líneas vacías para mantener espacios entre párrafos
        if (!trimmedLine) {
          return '<br/>';
        }
        
        if (trimmedLine.startsWith('-')) {
          const content = trimmedLine.substring(1).trim();
          return `<li>${content}</li>`;
        } else if (trimmedLine && !trimmedLine.includes('<li>')) {
          return `<p>${trimmedLine}</p>`;
        }
        return trimmedLine;
      });
    
    return processedLines.join('');
  };

  const renderHtmlAsText = (
    node: any,
    index: number,
    siblings: any,
    parent: any,
    defaultRenderer: any,
  ) => {
    if (node.name === 'p') {
      // Divide el texto por saltos de línea y renderiza cada línea como un <Text> hijo
      const lines = node.children
        .map((child: any) => (typeof child === 'string' ? child : child.data || ''))
        .join('')
        .split('\n');

      return (
        <Text style={styles.paragraphText} key={index}>
          {lines.map((line: string, i: number) => (
            <Text key={i} style={styles.paragraphText}>
              {line}
              {i < lines.length - 1 ? '\n' : ''}
            </Text>
          ))}
        </Text>
      );
    }
    if (node.name === 'b') {
      return (
        <Text style={[styles.paragraphText, { fontWeight: 'bold' }]} key={index}>
          {defaultRenderer(node.children, parent)}
        </Text>
      );
    }
    if (node.name === 'u') {
      let textContent = '';
      if (node.children && node.children.length > 0) {
        textContent = node.children
          .map((child: any) => {
            if (typeof child === 'string') return child;
            if (child.data) return child.data;
            return '';
          })
          .join('');
      }
      
      console.log('🔍 Etiqueta <u> encontrada, texto:', textContent);
      
      return (
        <Text
          onPress={() => {
            console.log('👆 Click en etiqueta <u>, texto:', textContent);
            console.log('👆 Llamando handleInternalLinkPress con:', textContent);
            handleInternalLinkPress(textContent);
          }}
          style={[styles.paragraphText, styles.link]}
          key={index}>
          {defaultRenderer(node.children, parent)}
        </Text>
      );
    }
    if (node.name === 'a') {
      const href = node.attribs.href;
      const isInternalLink = href && (href.startsWith('app://') || href.startsWith('internal://'));
      
      return (
        <Text
          onPress={() => {
            if (isInternalLink && handleInternalLinkPress) {
              const route = href.replace(/^(app:\/\/|internal:\/\/)/, '');
              handleInternalLinkPress(route);
            } else if (handleInternalLinkPress) {
              handleInternalLinkPress(href);
            } else {
              (navigation as any).navigate('WebViewPage', {
                url: href,
              });
            }
          }}
          style={[styles.paragraphText, styles.link]}
          key={index}>
          {defaultRenderer(node.children, parent)}
        </Text>
      );
    }
    if (node.name === 'li') {
      return (
        <View key={index} style={styles.bulletItem}>
          <Text style={styles.bullet}>•</Text>
          <Text style={styles.bulletText}>
            {defaultRenderer(node.children, parent)}
          </Text>
        </View>
      );
    }
    if (node.name === 'ul') {
      return (
        <View key={index} style={styles.bulletContainer}>
          {defaultRenderer(node.children, parent)}
        </View>
      );
    }
    if (node.name === 'br') {
      return <View key={index} style={{ height: 25 }} />;
    }
  };

  const { content: mainContent, source } = splitContentAndSource(htmlText);

  return (
    <>
      <HTMLView
        style={[styles.container, style]}
        value={processHtmlWithBullets(mainContent)}
        renderNode={renderHtmlAsText}
      />
      {source && (
        <Text style={styles.sourceText}>{source}</Text>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 0,
    backgroundColor: '',
    marginBottom: 24,
  },
  bulletItem: {
    flexDirection: 'row',
    paddingLeft: 0,
    marginBottom: 8,
    marginLeft: 0,
    alignItems: 'flex-start',
  },
  bulletContainer: {
    marginVertical: 8,
  },
  bullet: {
    fontSize: 20,
    color: '#333333',
    marginRight: 8,
    lineHeight: 24,
  },
  bulletText: {
    fontFamily: 'SFProText-Regular',
    flex: 1,
    fontSize: 16,
    color: '#333333',
    lineHeight: 24,
  },
  paragraphText: {
    fontFamily: 'SFProText-Regular',
    fontWeight: '400',
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: 0,
    color: '#000',
  },
  link: {
    fontFamily: 'SFProText-Regular',
    color: '#f18285',
    fontSize: 16,
    lineHeight: 24,
  },
  sourceText: {
    fontFamily: 'SFProText-Regular',
    lineHeight: 24,
    fontSize: 16,
    color: '#000',
  },
}); 