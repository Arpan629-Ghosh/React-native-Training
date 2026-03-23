import { View, Text, StyleSheet, Image, Button } from 'react-native'
import React, { useState } from 'react'

const BasicComponents = () => {
    const [count, setCount] = useState<number>(0);

  return (
    <View>
      <View style={styles.boxContainer}>
              <View style={styles.redBox} />
              <View style={styles.greenBox} />
              <View style={styles.blueBox} />
            </View>
      
            {/* Text component */}
            <Text style={styles.myFirstText}>My First React native course</Text>
            <Text style={styles.nestedText}>
              Text component can be <Text style={styles.bold}>Nested</Text>
            </Text>
      
            {/* Image component */}
            <Image
              style={styles.image}
              source={{
                uri: 'https://reactnative.dev/docs/assets/p_cat2.png',
              }}
            />
      
            <Image style={styles.image} source={require('../../assets/sample.jpg')} />
            
            {/* Button component */}
      
            <Button
              color={'red'}
              title='Click Me'
              // disabled={true}
              onPress={() => setCount(count + 1)}
            />
            <Text style={styles.myFirstText}>Count is : { count }</Text>
      </View>
      

  )
}


const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  boxContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  redBox: {
    width: 50,
    height: 50,
    backgroundColor: 'red',
  },
  greenBox: {
    width: 50,
    height: 50,
    backgroundColor: 'green',
  },
  blueBox: {
    width: 50,
    height: 50,
    backgroundColor: 'blue',
  },
  myFirstText: {
    fontSize: 20,
  },
  nestedText: {
    
    fontSize: 20,
  },
  bold: {
    color: "red",
    fontWeight: 'bold'
  },
  image: {
    width: 150,
    height: 150,
    resizeMode: 'contain',
    marginBottom: 10,
    marginLeft: 10
  }
});

export default BasicComponents