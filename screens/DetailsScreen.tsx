import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

type RootStackParamList = {
  Login: undefined;
  Posts: undefined;
  Details: { post: Post };
  Counter: undefined;
};

type Props = NativeStackScreenProps<RootStackParamList, "Details">;

const DetailsScreen: React.FC<Props> = ({ route }) => {
  const { post } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{post.title}</Text>
      <Text style={styles.body}>{post.body}</Text>
      <Text style={styles.info}>Post ID: {post.id}</Text>
      <Text style={styles.info}>User ID: {post.userId}</Text>
    </ScrollView>
  );
};

export default DetailsScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 16 },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 12, color: "#222" },
  body: { fontSize: 16, lineHeight: 22, color: "#444", marginBottom: 12 },
  info: { fontSize: 14, color: "#666" },
});
