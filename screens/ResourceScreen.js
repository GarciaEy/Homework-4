import { View, Text, Pressable, FlatList, StyleSheet } from "react-native";

const resources = [
  {
    id: "1",
    title: "Math Guide",
  },
  {
    id: "2",
    title: "Science Notes",
  },
  {
    id: "3",
    title: "technology assistance",
  },
];

export default function ResourcesScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Resources</Text>
      <FlatList
        data={resources}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable
            style={styles.card}
            onPress={() => navigation.navigate("Details", { recipe: item })}
          >
            <Text style={styles.cardTitle}>{item.title}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  heading: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
  },
  card: {
    backgroundColor: "#f8f8f8",
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
  },
});
