import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 16,
  },
  header: {
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1877f2",
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  userName: {
    fontSize: 16,
    fontWeight: "bold",
    marginLeft: 12,
  },
  input: {
    fontSize: 16,
    minHeight: 100,
    textAlignVertical: "top",
    marginBottom: 20,
  },
  mediaButtons: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 20,
  },
  mediaButton: {
    padding: 12,
    backgroundColor: "#f0f2f5",
    borderRadius: 8,
  },
  mediaButtonText: {
    fontSize: 14,
    color: "#65676b",
  },
  postButton: {
    backgroundColor: "#1877f2",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  postButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
