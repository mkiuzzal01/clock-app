import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

interface LowerPartProps {
  isExpended?: boolean;
  onPress: () => void;
}

export default function LowerPart({ isExpended, onPress }: LowerPartProps) {
  return (
    <View style={styles.container}>
      {/* Weather Section */}
      <View style={styles.weatherContainer}>
        <Image source={require('../../../assets/sun.png')} style={styles.icon} />
        <Text style={styles.weatherText}>GOOD MORNING</Text>
      </View>

      {/* Time Section */}
      <View style={styles.timeContainer}>
        <Text style={styles.time}>
          11:37 <Text style={styles.timeZone}>BST</Text>
        </Text>
        <Text style={styles.location}>IN LONDON, UK</Text>
      </View>

  );
}

const styles = {};
