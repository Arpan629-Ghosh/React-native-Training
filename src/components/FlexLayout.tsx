import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const FlexLayout = () => {
    return (
      <View style={styles.container}>
            <Text style={styles.headerText}>Layout using flex</Text>
            <Text>Main Axis (Row)</Text>
            <View style={styles.rowContainer}>
                <View style={[styles.box, styles.red] } />
                <View style={[styles.box, styles.green] } />
                <View style={[styles.box, styles.blue] } />
            </View>
            <View style={styles.colContainer}>
                <View style={[styles.box, styles.red] } />
                <View style={[styles.box, styles.green] } />
                <View style={[styles.box, styles.blue] } />
            </View>
      </View>
    );
}

export default FlexLayout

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
  rowContainer: {
    flexDirection: 'row',
    marginTop: 15,
    justifyContent: 'space-around',
  },
  box: {
    height: 50,
    width: 50,
  },
  red: {
    backgroundColor: 'red',
  },
  green: {
    backgroundColor: 'green',
  },
  blue: {
    backgroundColor: 'blue',
  },
  colContainer: {
    height: 200,
    marginTop: 15,
    justifyContent: 'space-around',
  },
});