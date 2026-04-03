import { Text, TextInput, TouchableOpacity, View } from "react-native";
import styles from "../../styles/CreatePostStyles";

export default function CreatePost() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Create Post</Text>
      </View>
      <TextInput
        style={styles.input}
        placeholder="What's on your mind?"
        multiline
      />
      <TouchableOpacity style={styles.postButton}>
        <Text style={styles.postButtonText}>Post</Text>
      </TouchableOpacity>
    </View>
  );
}
