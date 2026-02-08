import { useState } from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { DatePicker } from 'react-native-custom-datetimepicker';

export default function App() {

  const [ datePickerVisible, setDatePickerVisible] = useState(false);

  return (
    <View style={styles.container}>
      <DatePicker modalVisible={datePickerVisible} onClose={() => {
        setDatePickerVisible(false)
      }}/>
      <Text onPress={() => {
        setDatePickerVisible(true);
      }}> Open Date Picker </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
