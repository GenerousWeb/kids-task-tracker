import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import { Button, Text, TextInput } from "react-native-paper";
import { useKids } from "../../context/KidsContext";

export default function AddKidScreen({ navigation }) {
  const [name, setName] = useState("");
  const { addKid } = useKids();

  function onSave() {
    if (!name.trim()) return;
    addKid({ name: name.trim() });
    navigation.goBack();
  }

  return (
    <View style={styles.container}>
      <Text style={{ marginBottom: 8 }}>Add a new kid profile</Text>
      <TextInput
        label="Name"
        value={name}
        onChangeText={setName}
        style={{ marginBottom: 12 }}
      />
      <Button mode="contained" onPress={onSave} disabled={!name.trim()}>
        Save
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, flex: 1 },
});