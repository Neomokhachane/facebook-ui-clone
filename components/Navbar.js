import { Text, View } from "react-native";
import styles from "../styles/NavbarStyles";

export default function Navbar({ title }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}
