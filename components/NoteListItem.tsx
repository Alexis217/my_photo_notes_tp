import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { PhotoNote } from "../types/types";

export default function NoteListItem({
  note,
  onPress,
}: {
  note: PhotoNote;
  onPress: () => void;
}) {
  return (
    <Pressable style={styles.container} onPress={onPress}>
      {note.imageUri ? (
        <Image source={{ uri: note.imageUri }} style={styles.thumb} />
      ) : (
        <View style={[styles.thumb, { backgroundColor: "#ccc" }]} />
      )}

      <View style={styles.info}>
        <Text numberOfLines={1} style={styles.title}>
          {note.title}
        </Text>
        <Text numberOfLines={1} style={styles.date}>
          {new Date(note.updatedAt).toLocaleString()}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: "row", padding: 10, alignItems: "center" },
  thumb: { width: 64, height: 64, borderRadius: 8, backgroundColor: "#eee" },
  info: { marginLeft: 12, flex: 1 },
  title: { fontSize: 16, fontWeight: "600" },
  date: { fontSize: 12, color: "#666", marginTop: 4 },
});
