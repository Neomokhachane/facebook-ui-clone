import { Text, View } from "react-native";
import styles from "../styles/StoryStyles";

export default function StoryItem({ name, isAdd }) {
  return (
    <View style={styles.container}>
      <View style={[styles.circle, isAdd && styles.addCircle]}>
        {isAdd && <Text style={styles.addText}>+</Text>}
      </View>
      <Text style={styles.name}>{name}</Text>
    </View>
  );
}
