import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Avatar, Button, Card, Text } from "react-native-paper";
import { useKids } from "../../context/KidsContext";
import PointsIcon from "../ui/PointsIcon";

const defaultRewards = [
  { id: "toy", title: "Gift a Toy", cost: 10 },
  { id: "playdate", title: "Playdate", cost: 15 },
  { id: "sleepover", title: "Sleepover", cost: 25 },
];

export default function KidDetailScreen({ route }) {
  const { kidId } = route.params;
  const { kids, addPoints, categories, totalPoints, redeemReward } = useKids();
  const kid = kids.find((k) => k.id === kidId);
  if (!kid)
    return (
      <View style={styles.container}>
        <Text>Kid not found</Text>
      </View>
    );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ padding: 16 }}
    >
      <View style={{ alignItems: "center", marginBottom: 12 }}>
        <Avatar.Text size={96} label={kid.name[0]} />
        <Text variant="titleLarge">{kid.name}</Text>
        <Text>Total Points: {totalPoints(kid)}</Text>
      </View>

      <Text variant="titleMedium" style={{ marginBottom: 8 }}>
        Add Points
      </Text>
      {categories.map((c) => (
        <Card key={c.id} style={{ marginBottom: 8 }}>
          <Card.Title
            title={c.label}
            left={() => (
              <PointsIcon category={c} value={kid.points[c.id] || 0} />
            )}
            right={() => (
              <Button onPress={() => addPoints(kid.id, c.id, 1)}>+1</Button>
            )}
          />
        </Card>
      ))}

      <Text variant="titleMedium" style={{ marginTop: 12 }}>
        Rewards
      </Text>
      {defaultRewards.map((r) => (
        <Card key={r.id} style={{ marginTop: 8, padding: 8 }}>
          <Card.Title title={r.title} subtitle={`Cost: ${r.cost} pts`} />
          <Card.Actions>
            <Button onPress={() => redeemReward(kid.id, r)}>Redeem</Button>
          </Card.Actions>
        </Card>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({ container: { flex: 1 } });