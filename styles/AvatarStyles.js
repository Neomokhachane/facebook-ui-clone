import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    position: "relative",
  },
  size40: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  size50: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  image: {
    width: "100%",
    height: "100%",
    borderRadius: "50%",
  },
  placeholder: {
    backgroundColor: "#e4e6eb",
  },
  onlineDot: {
    position: "absolute",
    bottom: 2,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#31a24c",
    borderWidth: 2,
    borderColor: "#fff",
  },
});
