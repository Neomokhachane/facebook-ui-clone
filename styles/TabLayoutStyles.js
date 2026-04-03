import { StyleSheet } from "react-native";

export default StyleSheet.create({
  headerStyle: {
    backgroundColor: "#fff",
  },
  headerTitleStyle: {
    color: "#1877f2",
    fontSize: 24,
    fontWeight: "bold",
  },
  headerRight: {
    flexDirection: "row",
    marginRight: 16,
  },
  headerIcon: {
    fontSize: 20,
    marginLeft: 20,
  },
  tabBar: {
    backgroundColor: "#fff",
    borderTopWidth: 0.5,
    borderTopColor: "#ddd",
    paddingBottom: 5,
    paddingTop: 5,
    height: 50,
  },
  tabBarActiveTintColor: "#1877f2",
  tabBarInactiveTintColor: "#65676b",
});
