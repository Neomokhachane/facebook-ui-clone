import { Text, TextInput, View } from "react-native";
import styles from "../styles/ScreenStyles";

export default function Explore() {
  return (
    <View style={styles.container}>
      <TextInput style={styles.searchBar} placeholder="Search Facebook" />
      <Text style={styles.text}>Recent: Senate, Lebohang, Tlalane</Text>
    </View>
  );
}
