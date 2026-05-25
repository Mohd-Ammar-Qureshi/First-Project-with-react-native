import {
  Image,
  StyleSheet,
  Text,
  View,
  useColorScheme,
  Pressable,
  Linking,
} from 'react-native';
import React from 'react';

const ChatProfiles = () => {

  const profile = [
    {
      id: 1,
      img: 'https://randomuser.me/api/portraits/men/1.jpg',
      name: 'Ammar',
      about: 'React Native Developer',
      linkedin: 'https://www.linkedin.com/in/ammar-qureshi858/'
    },
    {
      id: 2,
      img: 'https://randomuser.me/api/portraits/women/2.jpg',
      name: 'Sara',
      about: 'Frontend Developer',
    },
    {
      id: 3,
      img: 'https://randomuser.me/api/portraits/men/3.jpg',
      name: 'Ali',
      about: 'UI Designer',
    },
    {
      id: 4,
      img: 'https://randomuser.me/api/portraits/women/4.jpg',
      name: 'Zoya',
      about: 'Backend Developer',
    },
    {
      id: 5,
      img: 'https://randomuser.me/api/portraits/men/5.jpg',
      name: 'Ahmed',
      about: 'Full Stack Developer',
    },
    {
      id: 6,
      img: 'https://randomuser.me/api/portraits/women/6.jpg',
      name: 'Noor',
      about: 'Mobile App Developer',
    },
    {
      id: 7,
      img: 'https://randomuser.me/api/portraits/men/7.jpg',
      name: 'Usman',
      about: 'Software Engineer',
    },
    {
      id: 8,
      img: 'https://randomuser.me/api/portraits/women/8.jpg',
      name: 'Ayesha',
      about: 'Graphic Designer',
    },
    {
      id: 9,
      img: 'https://randomuser.me/api/portraits/men/9.jpg',
      name: 'Bilal',
      about: 'JavaScript Expert',
    },
    {
      id: 10,
      img: 'https://randomuser.me/api/portraits/women/10.jpg',
      name: 'Fatima',
      about: 'Tech Enthusiast',
    },
  ];

  const theme = useColorScheme();
  const isDarkMode = theme === 'dark';

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <Text
          style={{
            color: isDarkMode ? '#FFF' : '#000',
            fontSize: 24,
            fontWeight: 'bold',
          }}>
          Chat Profiles 
        </Text>
        <Text style={{color: isDarkMode ? '#6e6e6e':'#c4c3c3',fontSize:13}}>
            click fist profile to linkedin profile</Text>
      </View>

      <View style={styles.mainContainer}>
        {profile.map(({ id, img, name, about, linkedin }) => (
         <Pressable
          key={id}
          onPress={() =>{
             if (linkedin){
            
              Linking.openURL(linkedin)}
          }}
          style={({ pressed }) => [
            styles.card,
            {
              backgroundColor: pressed
                ? isDarkMode? '#444':'#f0eded'
                : isDarkMode
                ? '#030303'
                : '#fff',

              transform: [
                {
                  scale: pressed ? 0.97 : 1,
                },
              ],
            },
          ]}>

          <Image
            style={styles.image}
            source={{ uri: img }}
          />

          <View>
            <Text
              style={[
                styles.name,
                { color: isDarkMode ? '#fff' : '#000' },
              ]}>
              {name}
            </Text>

            <Text
              style={[
                styles.about,
                { color: isDarkMode ? '#ccc' : '#555' },
              ]}>
              {about}
            </Text>
          </View>

        </Pressable>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
  },

  headerContainer: {
    marginBottom: 20,
  },

  mainContainer: {
    gap: 15,
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    paddingHorizontal: 4,
    borderRadius:3
  },

  image: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },

  textContainer: {
    
  },

  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  about: {
    fontSize: 14,
  },
});

export default ChatProfiles;