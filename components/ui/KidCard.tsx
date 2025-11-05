import React from "react";
import { StyleSheet } from "react-native";
import { Avatar, Card } from "react-native-paper";

export default function KidCard({ kid, onPress }) {
  const initials = kid.name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");
  const total = Object.values(kid.points || {}).reduce((a, b) => a + b, 0);

  return (
    <Card style={styles.card} onPress={onPress}>
      <Card.Title
        title={kid.name}
        subtitle={`Points: ${total}`}
        left={() => <Avatar.Text size={48} label={initials} />}
      />
    </Card>
  );
}

const styles = StyleSheet.create({ card: { margin: 8 } });