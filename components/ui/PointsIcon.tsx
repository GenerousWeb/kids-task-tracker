import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function PointsIcon({ category, value = 0 }) {
  return (
    <View style={styles.container}>
      <View style={styles.iconBox}>
        <Text style={{ fontSize: 20 }}>{category.icon}</Text>
      </View>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{value}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 56,
    height: 56,
    alignItems: "center",
    justifyContent: "center",
    position: "absolute",
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: "#FFF9C4",
    alignItems: "center",
    justifyContent: "center",
  },
  badge: {
    position: "absolute",
    right: 2,
    top: 2,
    backgroundColor: "#FF5252",
    borderRadius: 10,
    minWidth: 20,
    paddingHorizontal: 4,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: { color: "white", fontSize: 12, fontWeight: "700" },
});