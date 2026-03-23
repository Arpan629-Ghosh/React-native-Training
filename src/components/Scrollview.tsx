import { View, Text, StyleSheet, ScrollView } from 'react-native'
import React from 'react'

const Scrollview = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.headerText}> Scroll View Component</Text>
      <ScrollView
        style={styles.scrollview}
        contentContainerStyle={styles.scrollviewcontent}
        bounces={true}
        showsVerticalScrollIndicator={true}
        nestedScrollEnabled={true}
      >
        {[...Array(20)].map((_, index) => (
          <View key={index} style={styles.box}>
            <Text style={styles.boxText}>{index + 1}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  headerText: {
  
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    marginTop: 20,
    textDecorationLine: 'underline',
  },
  scrollview: {
    height: 200,
    backgroundColor: '#f0f0f0',
  },
  scrollviewcontent: {
    padding: 20,
    },
    box: {
        height: 40,
        marginBottom: 10,
        backgroundColor: '#3498db',
        justifyContent: 'center',
        alignContent: 'center'
    },
    boxText: {
        color: '#ffffff',
        fontWeight: 'bold'
    }
});

export default Scrollview