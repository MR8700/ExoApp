import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
type props={
    image:undefined;
    taille:number;
    bordure:number;
};
const ImageCentre = ({image, taille, bordure }:props) => {
  return (
    <View 
    style={[styles.conteneur, 
    {width:taille, height:taille, 
    borderRadius:bordure, 
    borderColor:'#6058f7ff'}]}>
    
    <Image
      source={image}
      style={styles.image}
      resizeMode='contain'
    />
    </View>
  );
};

const styles = StyleSheet.create({
  conteneur: {
    justifyContent:'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    
  },
  image: {
    flex:1,
    width: '100%',
    height: '100%'
  },
});

export default ImageCentre;