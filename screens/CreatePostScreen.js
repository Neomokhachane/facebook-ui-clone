import { Text, TextInput, TouchableOpacity, View } from "react-native";
import Avatar from "../components/Avatar";
import styles from "../styles/CreatePostStyles";

export default function CreatePost() {
  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Create Post</Text>

      <View style={styles.userInfo}>
        <Avatar size={50} />
        <Text style={styles.userName}>Neo </Text>
      </View>

      <TextInput
        style={styles.input}
        placeholder="What's on your mind?"
        placeholderTextColor="#65676b"
        multiline
      />

      <View style={styles.mediaButtons}>
        <TouchableOpacity style={styles.mediaButton}>
          <Text style={styles.mediaButtonText}> Photo</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.mediaButton}>
          <Text style={styles.mediaButtonText}>Video</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.mediaButton}>
          <Text style={styles.mediaButtonText}> Check in</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.mediaButton}>
          <Text style={styles.mediaButtonText}># Hashtag</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.postButton}>
        <Text style={styles.postButtonText}>Post</Text>
      </TouchableOpacity>
    </View>
  );
}
