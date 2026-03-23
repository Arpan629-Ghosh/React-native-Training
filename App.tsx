


import {ScrollView, StyleSheet, View } from 'react-native';
import BasicComponents from './src/components/BasicComponents';
import Textinput from './src/components/Textinput';
import Scrollview from './src/components/Scrollview';
import FlexLayout from './src/components/FlexLayout';
import Touchable from './src/components/Touchable';


function App() {


  return (
    // View component
    <ScrollView nestedScrollEnabled={true} contentContainerStyle={styles.scrollview }>
      <View style={styles.container}>
        <BasicComponents />
        <Textinput />
        <Scrollview />
        <FlexLayout />
        <Touchable />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },

  scrollview: {
    padding: 20
  }
  
});



export default App;
