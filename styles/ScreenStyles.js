import { StyleSheet } from "react-native";

export default StyleSheet.create({
  // Search screen
  container: {
    flex: 1,
    backgroundColor: "#f0f2f5",
    padding: 20,
  },
  searchBar: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 20,
    width: "100%",
    marginBottom: 20,
  },
  text: {
    fontSize: 14,
    color: "#050505",
    marginVertical: 5,
  },

  // Profile screen
  profileContainer: {
    flex: 1,
    backgroundColor: "#f0f2f5",
  },
  profileHeader: {
    backgroundColor: "#fff",
    alignItems: "center",
    padding: 20,
    marginBottom: 10,
  },
  profileAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#ddd",
    marginBottom: 10,
  },
  profileUserName: {
    fontSize: 20,
    fontWeight: "bold",
  },
  profileBio: {
    fontSize: 14,
    color: "#65676b",
    marginTop: 5,
  },
  profileStats: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 15,
    marginBottom: 10,
    justifyContent: "space-around",
  },
  profileStat: {
    alignItems: "center",
  },
  profileStatNumber: {
    fontSize: 18,
    fontWeight: "bold",
  },
  profileStatLabel: {
    fontSize: 12,
    color: "#65676b",
  },
  profilePost: {
    backgroundColor: "#fff",
    marginHorizontal: 10,
    marginBottom: 10,
    padding: 12,
    borderRadius: 10,
  },
});
