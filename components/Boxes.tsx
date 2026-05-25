import {
  Text,
  StyleSheet,
  View,
  Image,
  useColorScheme,
} from 'react-native';
import React from 'react';

const Boxes = () => {
  const theme = useColorScheme();
  const isDarkMode = theme === 'dark';

  return (
    <View>
      <Text
        style={[
          styles.heading,
          { color: isDarkMode ? '#fff' : '#000' },
        ]}>
        Boxes Example
      </Text>

      <View style={styles.container}>
        
        <View style={[styles.card, styles.box1]}>
          <Image
            source={{
              uri: 'https://cdn-icons-png.flaticon.com/512/1828/1828884.png',
            }}
            style={styles.image}
          />
          <Text style={styles.text}>Red</Text>
        </View>

        <View style={[styles.card, styles.box2]}>
          <Image
            source={{
              uri: 'https://cdn-icons-png.flaticon.com/512/427/427735.png',
            }}
            style={styles.image}
          />
          <Text style={styles.text}>Green</Text>
        </View>

        <View style={[styles.card, styles.box3]}>
          <Image
            source={{
              uri: 'https://cdn-icons-png.flaticon.com/512/4140/4140048.png',
            }}
            style={styles.image}
          />
          <Text style={styles.text}>Blue</Text>
        </View>

      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 8,
  },

  heading: {
    fontSize: 24,
    fontWeight: '700',
    paddingHorizontal: 10,
  },

  card: {
    height: 140,
    width: 100,
    borderRadius: 8,
    margin: 8,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },

  image: {
    width: 50,
    height: 50,
    marginBottom: 10,
  },

  text: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },

  box1: {
    backgroundColor: 'red',
  },

  box2: {
    backgroundColor: 'green',
  },

  box3: {
    backgroundColor: 'blue',
  },
});

export default Boxes;