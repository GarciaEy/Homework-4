// import {
//   View,
//   Text,
//   Pressable,
//   FlatList,
//   StyleSheet,
//   Button,
// } from "react-native";

// const recipes = [
//   {
//     id: "1",
//     title: "Spaghetti Bolognese",
//     description: "A classic Italian pasta dish with rich meat sauce.",
//   },
//   {
//     id: "2",
//     title: "Chicken Curry",
//     description: "A flavorful curry dish with tender chicken pieces.",
//   },
//   {
//     id: "3",
//     title: "Beef Stroganoff",
//     description: "A creamy Russian dish with sautéed beef and mushrooms.",
//   },
// ];

// export default function HomeScreen({ navigation }) {
//   return (
//     <View style={styles.container}>
//       <Text style={styles.heading}>Recipes</Text>
//       <FlatList
//         data={recipes}
//         keyExtractor={(item) => item.id}
//         renderItem={({ item }) => (
//           <Pressable
//             style={styles.card}
//             onPress={() => navigation.navigate("Details", { recipe: item })}
//           >
//             <Text style={styles.cardTitle}>{item.title}</Text>
//           </Pressable>
//         )}
//       />
//       <Button
//         title="About This App"
//         onPress={() => navigation.navigate("About")}
//       />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 20,
//   },
//   heading: {
//     fontSize: 24,
//     fontWeight: "bold",
//     marginBottom: 15,
//   },
//   card: {
//     backgroundColor: "#f8f8f8",
//     padding: 15,
//     marginBottom: 10,
//     borderRadius: 8,
//     elevation: 2,
//   },
//   cardTitle: {
//     fontSize: 18,
//   },
// });

import { View, Text, StyleSheet } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home Screen</Text>
      <Text style={styles.paragraph}>Welcome to the Student Hub!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },
  paragraph: {
    fontSize: 16,
    textAlign: "center",
  },
});
