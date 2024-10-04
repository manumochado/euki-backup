import { Text } from '@/components/ui/CustomText';
import Colors from '@/lib/constants/Colors';

export const htmlRenderBySizeFN = (size: number = 16) => {
  const renderHtmlAsText = (
    node: any,
    index: number,
    siblings: any,
    parent: any,
    defaultRenderer: any,
  ) => {
    if (node.name === 'p') {
      return (
        <Text size={size} key={index}>
          {defaultRenderer(node.children, parent)}
        </Text>
      );
    }
    if (node.name === 'b') {
      return (
        <Text weight={800} size={size} fontVariant="medium" key={index}>
          {defaultRenderer(node.children, parent)}
        </Text>
      );
    }
    if (node.name === 'a') {
      return (
        <Text size={size} className="underline" key={index}>
          {defaultRenderer(node.children, parent)}
        </Text>
      );
    }
    if (node.name === 'span') {
      return (
        <Text size={size} color={Colors.light.primary} key={index}>
          {defaultRenderer(node.children, parent)}
        </Text>
      );
    }
  };
  return renderHtmlAsText;
};

export const renderNodeSize14 = htmlRenderBySizeFN(14);
export const renderNodeSize16 = htmlRenderBySizeFN();
