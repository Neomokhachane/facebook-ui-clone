import { Text, View } from "react-native";
import styles from "../../styles/ScreenStyles";

export default function Profile() {
  return (
    <View style={styles.profileContainer}>
      <View style={styles.profileHeader}>
        <View style={styles.profileAvatar} />
        <Text style={styles.profileUserName}>Tweety nee</Text>
        <Text style={styles.profileBio}>Software Engineering Student</Text>
      </View>

      <View style={styles.profileStats}>
        <View style={styles.profileStat}>
          <Text style={styles.profileStatNumber}>2</Text>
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
        <Text>
          i just have to keep up to get what i want,there is no resting in the
          world of mortals
        </Text>
      </View>
      <View style={styles.profilePost}>
        <Text>
          i wonder if in this world there is someone that loves money as much as
          i do and also has the brains to generate it not just love it!
        </Text>
      </View>
    </View>
  );
}
