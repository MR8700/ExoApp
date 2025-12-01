import React from 'react';
import { StyleSheet, Text, TextStyle } from 'react-native';

type AfficheInfoProps = {
  label: string;
  valeur?: string | number;
  position?: TextStyle['textAlign'];      // flex-start n'est pas valide → textAlign (left, center, right)
  couleurBg?: string;
  fontSize?: number;
  fontFamily?: string;
  color?: string;
};

const AfficheInfo: React.FC<AfficheInfoProps> = ({
  label,
  valeur,
  position = 'left',          // équivalent à "flex-start"
  couleurBg = '#FFFFFF',
  fontSize = 12,
  fontFamily = 'Calibri',
  color = '#000000',
}) => {
  return (
    <Text
      style={[
        styles.afficheInfo,
        {
          textAlign: position,
          backgroundColor: couleurBg,
          fontSize,
          fontFamily,
          color,
        },
      ]}
    >
      {label}
      {valeur && `: ${valeur}`}
    </Text>
  );
};

const styles = StyleSheet.create({
  afficheInfo: {
    padding: 4,
  },
});

export default AfficheInfo;
