import { StyleSheet, Text, TouchableOpacity, View, Image, Linking, useColorScheme } from 'react-native'
import React from 'react'

const ActionCard = () => {
    const theme = useColorScheme();
    const isDarkMode = theme === 'dark'
  return (
    <View style={[styles.container, {
            backgroundColor: isDarkMode ? '#1e1e1e' : '#fff',
          },]}>
        <View style={styles.headerContainer}>
           <Text style={[styles.heading,{ color: isDarkMode ? '#fff' : '#000' }]}>ActionCard</Text>
        </View>
        <View>
            
        </View>
        <View style={styles.mainContainer}>
            <View style={[styles.textContainer]}>
                <Text style={[styles.title, { color: isDarkMode ? '#fff' : '#000' }]}>Demon slayer</Text>
             <Text style={[styles.ep, { color: isDarkMode ? '#fff' : '#000' }]}>S4 E8</Text>
            </View>
             
             <Image style={styles.image} source={{uri: 'data:image/jpeg;base64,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'}}/>
        </View>
        <View style={styles.footerContainer}>
            <Text style={[styles.discription, { color: isDarkMode ? '#cfcaca' : '#5f5e5e' }]}>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum perferendis aliquid nostrum. Recusandae nobis dolore sapiente velit dicta sint cumque. 
            </Text>
            <View style={styles.btnContainer}>
            <TouchableOpacity
            onPress={() =>( Linking.openURL("https://www.linkedin.com/in/ammar-qureshi858"))}
             >
                <Text style={styles.button1}>Linkedin</Text>
            </TouchableOpacity>
            <TouchableOpacity
            onPress={() =>( Linking.openURL("https://github.com/Mohd-Ammar-Qureshi"))}
             >                <Text style={styles.button2}>GitHub</Text>
            </TouchableOpacity>
            </View>
        </View>
    </View>
  )
}

export default ActionCard

const styles = StyleSheet.create({
    container:{
            marginHorizontal: 8,
            paddingVertical: 18,
            borderRadius:8,

            elevation: 50,
            shadowColor: '#000',
            shadowOffset: {
              width: 0,
              height: 2,
            },
            shadowOpacity: 0.2,
            shadowRadius: 4,
    },
    heading: {
    fontSize: 24,
    fontWeight: '700',
    paddingHorizontal: 10,
    marginBottom: 10,
  },

    headerContainer:{
    },
    mainContainer:{
    },
    textContainer:{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 12
    },
    title:{
          fontSize: 20,
          marginRight:20
    },
    ep:{ 
      fontSize: 20
},
    image:{
        height: 250,
        borderRadius:8
    },
    footerContainer:{
        paddingHorizontal: 8
    },
    discription:{
        marginVertical: 10,
        fontSize: 12,
    },
    btnContainer:{ 
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        marginTop: 20
    },
    button1:{
        backgroundColor: '#3568f5',
        color: '#fff',
        paddingHorizontal: 26,
        paddingVertical: 6,
        borderRadius: 6
    },
    button2:{
        backgroundColor: 'orange',
        paddingHorizontal: 26,
        paddingVertical: 6,
        borderRadius: 6
    },
})