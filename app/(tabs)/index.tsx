import {
  FlatList,
  SafeAreaView,
  ScrollView,
  TextInput,
  View,
} from "react-native";
import PostCard from "../../components/PostCard";
import StoryItem from "../../components/StoryItem";
import styles from "../../styles/HomeStyles";

const posts = [
  {
    id: "1",
    user: "Neo",
    text: "Nahana ole ngwana skolo osa robale ona le li assignments tse 4 tse submituwang the same weekend",
    likes: 124,
    comments: 50,
  },
  {
    id: "2",
    user: "Tweety",
    text: "spennding two whole days on the same project,then having to do 3 more that might also take 2 to 3 day to complete i feel like crying out ",
    likes: 1000,
    comments: 800,
  },
];

const stories = [
  { id: "1", name: "Your Story", isAdd: true },
  { id: "2", name: "Neo" },
  { id: "3", name: "Tweety" },
];

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.createPost}>
        <View style={styles.createPostAvatar} />
        <TextInput
          style={styles.createPostInput}
          placeholder="What's on your mind?"
        />
      </View>
      <View style={styles.storyWrapper}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {stories.map((item) => (
            <StoryItem key={item.id} name={item.name} isAdd={item.isAdd} />
          ))}
        </ScrollView>
      </View>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <PostCard
            user={item.user}
            text={item.text}
            likes={item.likes}
            comments={item.comments}
          />
        )}
      />
    </SafeAreaView>
  );
}
