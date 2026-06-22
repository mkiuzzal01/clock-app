import { View, Text, Image, StyleSheet } from 'react-native';

export default function UpperPart() {
  return (
    <View style={styles.container}>
      <View style={styles.quoteContainer}>
        <Text style={styles.quote}>
          “Lorem ipsum dolor sit amet, consectetur adipisicing elit
          unde molestiae saepe omnis tenetur distinctio.”
        </Text>

        <Text style={styles.author}>— MKI UZZAL</Text>
      </View>

      <Image source={require('../../../assets/refresh.png')} style={styles.refreshIcon} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,

  );
}

const styles = {};
