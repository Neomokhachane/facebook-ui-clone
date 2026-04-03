import { View } from "react-native";
import styles from "../styles/AvatarStyles";

export default function Avatar({ size = 40 }) {
  return (
    <View
      style={[
        styles.avatar,
        { width: size, height: size, borderRadius: size / 2 },
      ]}
    />
  );
}
