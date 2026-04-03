import { Text, View } from "react-native";
import styles from "../styles/ScreenStyles";

export default function Profile() {
  return (
    <View style={styles.profileContainer}>
      <View style={styles.profileHeader}>
        <View style={styles.profileAvatar} />
        <Text style={styles.profileUserName}>Neo Theko</Text>
        <Text style={styles.profileBio}>Software Engineering Student</Text>
      </View>

      <View style={styles.profileStats}>
        <View style={styles.profileStat}>
          <Text style={styles.profileStatNumber}>156</Text>
          <Text style={styles.profileStatLabel}>Posts</Text>
        </View>
        <View style={styles.profileStat}>
          <Text style={styles.profileStatNumber}>2.5k</Text>
          <Text style={styles.profileStatLabel}>Followers</Text>
        </View>
        <View style={styles.profileStat}>
          <Text style={styles.profileStatNumber}>1.2k</Text>
          <Text style={styles.profileStatLabel}>Following</Text>
        </View>
      </View>

      <View style={styles.profilePost}>
        <Text>Hello world! This is my first post.</Text>
      </View>
      <View style={styles.profilePost}>
        <Text>Learning React Native is fun!</Text>
      </View>
    </View>
  );
}
