import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  Image,
  useColorScheme,
} from 'react-native';

export default function ScrollableBoxes() {
  const theme = useColorScheme();
  const isDarkMode = theme === 'dark';

  // Array of image URLs
  const images = [
    'https://picsum.photos/200/300?random=1',
    'https://picsum.photos/200/300?random=2',
    'https://picsum.photos/200/300?random=3',
    'https://picsum.photos/200/300?random=4',
    'https://picsum.photos/200/300?random=5',
  ];

  return (
    <View>
      <Text
        style={[
          styles.heading,
          { color: isDarkMode ? '#fff' : '#000' },
        ]}>
        Scrollable Images
      </Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.container}>
        
        {images.map((item, index) => (
          <View key={index} style={styles.card}>
            <Image
              source={{ uri: item }}
              style={styles.image}
            />
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 8,
  },

  heading: {
    fontSize: 24,
    fontWeight: '700',
    paddingHorizontal: 10,
    marginBottom: 10,
  },

  card: {
    height: 120,
    width: 120,
    borderRadius: 10,
    marginRight: 10,
    overflow: 'hidden',
    backgroundColor: '#ddd',
    elevation: 5,
    shadowColor:'#000',

    shadowOffset:{
        width: 0,
        height: 2,
    },
    shadowOpacity:0.2,
    shadowRadius: 20
  },

  image: {
    width: '100%',
    height: '100%',
  },
});