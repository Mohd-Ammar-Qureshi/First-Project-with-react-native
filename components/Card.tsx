import {
  Image,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from 'react-native';
import React from 'react';

const Card = () => {
  const theme = useColorScheme();
  const isDarkMode = theme === 'dark';

  return (
    <View style={styles.shadowContainer}>
      <View
        style={[
          styles.mainContainer,
          {
            backgroundColor: isDarkMode ? '#1e1e1e' : '#fff',
          },
        ]}
      >
        <Text
          style={[
            styles.heading,
            { color: isDarkMode ? '#fff' : '#000' },
          ]}
        >
          Card image
        </Text>

        <View
          style={[
            styles.container,
            {
              backgroundColor: isDarkMode ? '#383838' : '#dadada',
            },
          ]}
        >
          <Image
            source={{
              uri: 'data:image/jpeg;base64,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',
            }}
            style={styles.cardImage}
            resizeMode="cover"
          />
        </View>

        <View style={styles.bottom}>
          <Text
            style={[
              styles.name,
              { color: isDarkMode ? '#fff' : '#000' },
            ]}
          >
            Hawa Mahal
          </Text>

          <Text
            style={[
              styles.location,
              { color: isDarkMode ? '#fff' : '#000' },
            ]}
          >
            Pink City, Jaipur
          </Text>

          <Text
            style={[
              styles.details,
              { color: isDarkMode ? '#fff' : '#000' },
            ]}
          >
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </Text>

          <Text
            style={[
              styles.dist,
              { color: isDarkMode ? '#adaaaa' : '#818181' },
            ]}
          >
            12 mins away
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  shadowContainer: {
    margin: 8,
    borderRadius: 10,

    elevation: 5, // Android shadow

    shadowColor: '#000', // iOS shadow
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },

  // MAIN CARD
  mainContainer: {
    borderRadius: 10,
    overflow: 'hidden', // keeps image inside rounded corners
    paddingBottom: 18,
  },

  container: {
  },

  cardImage: {
    borderTopRightRadius:8,
    borderTopLeftRadius: 8,
    width: '100%',
    height: 230,
  },

  heading: {
    fontSize: 24,
    fontWeight: '700',
    paddingHorizontal: 10,
    marginVertical: 10,
  },

  bottom: {
    paddingHorizontal: 8,
  },

  name: {
    fontSize: 20,
    fontWeight: 'bold',
    paddingVertical: 6,
  },

  location: {
    paddingVertical: 4,
  },

  details: {
    paddingVertical: 10,
  },

  dist: {},
});

export default Card;