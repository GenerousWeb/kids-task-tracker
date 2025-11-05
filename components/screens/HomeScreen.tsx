import React from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { FAB, Text } from "react-native-paper";
import { useKids } from "../../context/KidsContext";
import KidCard from "../ui/KidCard";

export default function HomeScreen({ navigation }) {
  const { kids } = useKids();

  return (
    <View style={styles.container}>
      <FlatList
        data={kids}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <KidCard
            kid={item}
            onPress={() => navigation.navigate("KidDetail", { kidId: item.id })}
          />
        )}
        ListEmptyComponent={
          <Text style={{ margin: 16 }}>No kids yet. Tap + to add one.</Text>
        }
      />

      <FAB
        style={styles.fab}
        icon="plus"
        onPress={() => navigation.navigate("AddKid")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  fab: { position: "absolute", right: 16, bottom: 16 },
});