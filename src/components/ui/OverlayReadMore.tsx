import React, { FC, useState } from 'react';
import {
  View,
  StyleSheet,
  Text,
  Pressable,
  Linking,
  Alert,
} from 'react-native';
import ModalComponent from '@/components/ui/Modal';
import Colors from '@/lib/constants/Colors';

type AdviceOverlayProps = {
  isVisible: boolean;
  onClose: () => void;
  htmlContent: string; // Contenido HTML a procesar
  showCheckbox?: boolean;
  onCheckboxToggle?: (checked: boolean) => void;
  primaryAction: {
    label: string;
    onPress: () => void;
  };
};

const OverlayReadMore: FC<AdviceOverlayProps> = ({
  isVisible,
  onClose,
  htmlContent,
  showCheckbox = false,
  onCheckboxToggle,
  primaryAction,
}) => {
  const [isChecked, setIsChecked] = useState(false);

  const handleCheckboxToggle = () => {
    const newCheckedState = !isChecked;
    setIsChecked(newCheckedState);
    if (onCheckboxToggle) {
      onCheckboxToggle(newCheckedState);
    }
  };

  const processHtmlContent = (html: string) => {
    const parts = html.split('\n\n'); // Divide por secciones
    const [headerText, titleText, ...linkSections] = parts;

    const links = linkSections.map(section => {
      const match = section.match(/<a href='(.*?)'>(.*?)<\/a>(.*)/); // Detecta href, texto del enlace y texto restante
      if (match) {
        return {
          href: match[1],
          linkText: match[2],
          remainingText: match[3]?.trim(),
        };
      }
      return { href: '', linkText: '', remainingText: section };
    });

    return { headerText, titleText, links };
  };

  const { headerText, titleText, links } = processHtmlContent(htmlContent);

  const openLink = (url: string) => {
    Linking.openURL(url).catch(err => {
      console.error('Error opening link: ', err);
      Alert.alert('Error', 'Unable to open the link.');
    });
  };

  return (
    <ModalComponent onClose={onClose} isVisible={isVisible}>
      <View style={styles.container}>
        {/* Header Text */}
        <Text style={styles.headerText}>{headerText}</Text>

        {/* Title Text */}
        <Text style={styles.titleText}>{titleText}</Text>

        {/* Render Links */}
        <View style={styles.linksContainer}>
          {links.map((link, index) => (
            <View key={index} style={styles.linkItem}>
              <Text style={styles.bullet}>{'\u2022'}</Text>
              <Text style={styles.normalText}>
                <Text
                  style={styles.linkText}
                  onPress={() => openLink(link.href)} // Abrir enlace en el navegador
                >
                  {link.linkText}
                </Text>{' '}
                {link.remainingText}
              </Text>
            </View>
          ))}
        </View>

        {/* Single Centered Action */}
        <View style={styles.singleActionContainer}>
          <Pressable onPress={primaryAction.onPress}>
            <Text style={styles.textButton}>{primaryAction.label}</Text>
          </Pressable>
        </View>
      </View>
    </ModalComponent>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'flex-start',
    position: 'relative',
  },
  headerText: {
    fontSize: 16,
    color: Colors.Gray2,
    lineHeight: 26,
    marginBottom: 10,
  },
  titleText: {
    fontSize: 16,
    color: Colors.Gray2,
    marginBottom: 15,
    marginTop: 10,
  },
  normalText: {
    fontSize: 16,
    color: Colors.Gray2,
    lineHeight: 24,
    marginBottom: 10,
  },
  linksContainer: {
    width: '100%',
    paddingHorizontal: 5,
  },
  linkText: {
    color: Colors.Gray2,
    textDecorationLine: 'underline',
  },
  linkItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 5,
  },
  bullet: {
    fontSize: 16,
    color: Colors.Gray2,
    marginRight: 8,
  },
  singleActionContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    marginTop: 15,
  },
  textButton: {
    color: Colors.light.primary,
    fontSize: 16,
    fontWeight: '500',
    paddingHorizontal: 20,
  },
});

export default OverlayReadMore;
