import { StyleSheet } from "react-native";

export default StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    marginHorizontal: 10,
    marginVertical: 6,
    padding: 12,
    borderRadius: 12,
    elevation: 3,
  },
  userRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  userName: {
    fontWeight: "bold",
    fontSize: 14,
    marginLeft: 10,
  },
  postContent: {
    fontSize: 13,
    marginBottom: 10,
  },
  stats: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  statsText: {
    fontSize: 11,
    color: "#65676b",
  },
  divider: {
    height: 1,
    backgroundColor: "#e4e6eb",
    marginVertical: 8,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  actionText: {
    color: "#65676b",
    fontWeight: "500",
    fontSize: 13,
  },
});
