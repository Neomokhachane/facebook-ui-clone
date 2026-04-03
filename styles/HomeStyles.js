import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f2f5",
  },
  createPost: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  createPostAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#e4e6eb",
    marginRight: 12,
  },
  createPostInput: {
    flex: 1,
    fontSize: 16,
    color: "#65676b",
    backgroundColor: "#f0f2f5",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
  },
  storyWrapper: {
    paddingVertical: 10,
    paddingLeft: 10,
    backgroundColor: "#fff",
    borderBottomWidth: 0.5,
    borderBottomColor: "#ddd",
  },
});
