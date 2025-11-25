import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { useNotes } from "../../hooks/NotesContext";

export default function NewNote() {
  const router = useRouter();
  const { createNote } = useNotes();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [images, setImages] = useState<string[]>([]);

  async function pickImage() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      setImages([...images, result.assets[0].uri]);
    }
  }

  async function save() {
    if (!title.trim()) return;

    await createNote({
      title,
      description,
      imageUris: images,
    });

    router.back();
  }

  return (
    <ScrollView style={{ padding: 16 }}>
      <TextInput
        placeholder="Título"
        style={{ fontSize: 18, borderBottomWidth: 1, marginBottom: 12 }}
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        placeholder="Contenido"
        style={{ borderBottomWidth: 1, marginBottom: 12 }}
        value={description}
        multiline
        onChangeText={setDescription}
      />

      <TouchableOpacity
        onPress={pickImage}
        style={{
          backgroundColor: "#000",
          padding: 12,
          borderRadius: 10,
          marginBottom: 16,
        }}
      >
        <Text style={{ color: "#fff", textAlign: "center" }}>Agregar foto</Text>
      </TouchableOpacity>

      {images.map((uri, index) => (
        <Image
          key={index}
          source={{ uri }}
          style={{
            width: "100%",
            height: 200,
            marginBottom: 12,
            borderRadius: 10,
          }}
        />
      ))}

      <TouchableOpacity
        onPress={save}
        style={{ backgroundColor: "green", padding: 14, borderRadius: 12 }}
      >
        <Text style={{ color: "#fff", textAlign: "center", fontSize: 16 }}>
          Guardar
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
