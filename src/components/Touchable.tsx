import { View, Text, StyleSheet, TouchableOpacity, TouchableHighlight } from 'react-native'
import React, { useState } from 'react'

const Touchable = () => {
    const [touchableCount, setTouchableCount] = useState(0)
    const [highlightCount, setHighlightCount] = useState(0);
  return (
    <View style={styles.container}>
      <Text style={styles.headerText}>Touchable Components</Text>
      <TouchableOpacity
        onPress={() => setTouchableCount(touchableCount + 1)}
        style={styles.button}
      >
        <Text style={styles.btntxt}>Touchable Opacity</Text>
      </TouchableOpacity>
          <TouchableHighlight
              onPress={() => setHighlightCount(highlightCount+1)}
              underlayColor={'red'}
              style={styles.button}>
        <Text style={styles.btntxt}>Touchable Highlight</Text>
      </TouchableHighlight>
    </View>
  );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 20
    },
    headerText: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 20,
        marginTop: 20,
        textDecorationLine: 'underline',
    },
    button: {
        backgroundColor: "blue",
        padding: 15,
        marginBottom: 20
    },
    btntxt: {
        color: "white",
        fontWeight: 'bold',
        fontSize: 18
    }
})

export default Touchable