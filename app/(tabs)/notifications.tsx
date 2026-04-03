import { Text, View } from "react-native";
import styles from "../../styles/ScreenStyles";

export default function Notifications() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>❤️ Neo liked your post</Text>
      <Text style={styles.text}>💬 John commented on your photo</Text>
      <Text style={styles.text}>↗️ Anna shared your post</Text>
    </View>
  );
}
