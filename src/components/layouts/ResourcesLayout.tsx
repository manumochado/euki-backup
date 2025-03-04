import React from 'react';
import { StyleSheet } from 'react-native';
import HTMLView from 'react-native-htmlview';
import MenstruationLayout from '@/layouts/MenstruationLayout';

interface ResourceLink {
  text: string;
  url: string;
}

interface ResourceSection {
  id: number;
  title: string;
  links: ResourceLink[];
}

interface ResourcesLayoutProps {
  title: string;
  sectionTitle: string;
  mainImage: any;
  description: string;
}

const ResourcesLayout = ({
  title,
  sectionTitle,
  mainImage,
  description,
}: ResourcesLayoutProps) => {
  const formattedDescription = description
    .replace(/- Alliance for Period Supplies/g, '⚫︎ <a href="https://google.com">Alliance for Period Supplies</a>')
    .replace(/- Good Rx/g, '⚫︎ <a href="https://google.com">Good Rx</a>')
    .replace(/- Planned Parenthood/g, '⚫︎ <a href="https://google.com">Planned Parenthood</a>')
    .replace(/- AMAZE/g, '⚫︎ <a href="https://google.com">AMAZE</a>');

  return (
    <MenstruationLayout
      title={title}
      sectionTitle={sectionTitle}
      mainImage={mainImage}
      description={
        <HTMLView
          value={`<div>${formattedDescription}</div>`}
          stylesheet={styles}
        />
      }
    />
  );
};

const styles = StyleSheet.create({
  a: {
    color: '#FF6B00',
    textDecorationLine: 'none',
  },
  div: {
    fontSize: 16,
    lineHeight: 24,
    paddingHorizontal: 16,
  }
});

export default ResourcesLayout; 