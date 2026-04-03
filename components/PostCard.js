import { Text, View } from "react-native";
import styles from "../styles/PostCardStyles";

export default function PostCard({ user, text, likes, comments }) {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <View style={styles.avatar} />
        <Text style={styles.user}>{user}</Text>
      </View>
      <Text style={styles.content}>{text}</Text>
      <View style={styles.actions}>
        <Text>👍 {likes}</Text>
        <Text>💬 {comments}</Text>
        <Text>↗️ Share</Text>
      </View>
    </View>
  );
}
