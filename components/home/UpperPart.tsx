import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

export default function UpperPart({ navigation }: { navigation: any }) {
  const aboutInfo = {
    name: "MD Khairul Islam",
    Age: 26,
    country: "Bangladesh",
    city: "Dhaka",
    job: "Software Engineer",

  }
  return (
    <View style={styles.container}>
      <View style={styles.quoteContainer}>
        <Text style={styles.quote}>
          “Lorem ipsum dolor sit amet, consectetur adipisicing elit
          unde molestiae saepe omnis tenetur distinctio.”
        </Text>

        <View style={styles.authorContainer}>
          <Text style={styles.author}>— MKI UZZAL</Text>
          {/* <TouchableOpacity onPress={() => navigation.navigate('About', { aboutInfo })}>
            <Text style={styles.linkText}>ABOUT HIS</Text>
          </TouchableOpacity> */}
        </View>
      </View>

  );
}

const styles = {};
