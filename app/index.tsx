import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  Image,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useNotes } from "../hooks/NotesContext";

export default function Home() {
  const router = useRouter();
  const { notes, createNote, deleteNote } = useNotes();

  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imageUris, setImageUris] = useState<string[]>([]);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  // Pedir permisos
  useEffect(() => {
    (async () => {
      await ImagePicker.requestCameraPermissionsAsync();
      await ImagePicker.requestMediaLibraryPermissionsAsync();
    })();
  }, []);

  // Abrir galería
  const openPicker = async () => {
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
    });
    if (!res.canceled && res.assets?.[0]?.uri) {
      setImageUris((prev) => [...prev, res.assets[0].uri]);
    }
  };

  // Abrir cámara
  const takePhoto = async () => {
    const res = await ImagePicker.launchCameraAsync({ quality: 1 });
    if (!res.canceled && res.assets?.[0]?.uri) {
      setImageUris((prev) => [...prev, res.assets[0].uri]);
    }
  };

  // Guardar nota
  const onSave = async () => {
    if (!title.trim()) {
      Alert.alert("Faltan datos", "El título no puede estar vacío.");
      return;
    }
    const newNote = await createNote({ title, description, imageUris });
    setTitle("");
    setDescription("");
    setImageUris([]);
    setShowForm(false);
    router.push(`/note/${newNote.id}`);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Mis Notas</Text>
        <Text style={styles.headerSubtitle}>Organizá tus ideas y fotos</Text>
      </View>

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16 }}
        ListEmptyComponent={
          <Text style={{ textAlign: "center", marginTop: 32, color: "#555" }}>
            No hay notas aún.
          </Text>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push(`/note/${item.id}`)}
          >
            {item.imageUris?.length > 0 && (
              <Image
                source={{ uri: item.imageUris[0] }}
                style={styles.cardImage}
              />
            )}
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardDate}>
                {new Date(item.createdAt).toLocaleDateString()}
              </Text>
            </View>
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => setDeleteId(item.id)}
            >
              <Text style={{ color: "#fff", fontSize: 18 }}>🗑</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        )}
      />

      <TouchableOpacity style={styles.fab} onPress={() => setShowForm(true)}>
        <Text style={styles.fabText}>＋</Text>
      </TouchableOpacity>

      {/* Modal nueva nota */}
      <Modal visible={showForm} animationType="slide" transparent>
        <View style={styles.formOverlay}>
          <View style={styles.formBox}>
            <Text style={styles.formTitle}>Nueva Nota</Text>

            <TextInput
              placeholder="Título"
              style={styles.inputTitle}
              value={title}
              onChangeText={setTitle}
            />
            <TextInput
              placeholder="Descripción"
              style={styles.inputContent}
              multiline
              value={description}
              onChangeText={setDescription}
            />

            <TouchableOpacity style={styles.button} onPress={takePhoto}>
              <Text style={styles.buttonText}>Tomar foto</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.button} onPress={openPicker}>
              <Text style={styles.buttonText}>Elegir de la galería</Text>
            </TouchableOpacity>

            {imageUris.map((uri, idx) => (
              <Image key={idx} source={{ uri }} style={styles.image} />
            ))}

            <TouchableOpacity
              style={[styles.button, { backgroundColor: "green" }]}
              onPress={onSave}
            >
              <Text style={styles.buttonText}>Guardar</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.button,
                { backgroundColor: "#555", marginTop: 10 },
              ]}
              onPress={() => setShowForm(false)}
            >
              <Text style={styles.buttonText}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Modal borrar nota */}
      <Modal visible={deleteId !== null} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>¿Eliminar esta nota?</Text>
            <Text style={styles.modalSubtitle}>
              Esta acción no se puede deshacer.
            </Text>
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.modalCancel}
                onPress={() => setDeleteId(null)}
              >
                <Text style={styles.modalCancelText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.modalDelete}
                onPress={async () => {
                  if (deleteId) await deleteNote(deleteId);
                  setDeleteId(null);
                }}
              >
                <Text style={styles.modalDeleteText}>Eliminar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

// Estilos (igual que antes)
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f7f7f7" },
  header: {
    paddingTop: 45,
    paddingBottom: 20,
    paddingHorizontal: 20,
    backgroundColor: "#000",
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerTitle: { fontSize: 28, fontWeight: "bold", color: "#fff" },
  headerSubtitle: { color: "#bbb", marginTop: 4 },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 14,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  cardImage: { width: 60, height: 60, borderRadius: 10, marginRight: 12 },
  cardTitle: { fontSize: 18, fontWeight: "600" },
  cardDate: { fontSize: 12, marginTop: 4, color: "#777" },
  deleteButton: {
    backgroundColor: "red",
    padding: 8,
    borderRadius: 8,
    marginLeft: 10,
  },
  fab: {
    position: "absolute",
    bottom: 26,
    right: 26,
    backgroundColor: "#000",
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    elevation: 6,
  },
  fabText: { color: "white", fontSize: 32, marginTop: -2 },
  formOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  formBox: {
    backgroundColor: "#fff",
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  formTitle: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  inputTitle: {
    fontSize: 18,
    borderBottomWidth: 1,
    marginBottom: 12,
    paddingBottom: 4,
  },
  inputContent: { borderBottomWidth: 1, marginBottom: 12, paddingBottom: 4 },
  button: {
    backgroundColor: "#000",
    padding: 12,
    borderRadius: 10,
    marginBottom: 16,
  },
  buttonText: { color: "#fff", textAlign: "center", fontSize: 16 },
  image: { width: "100%", height: 200, borderRadius: 10, marginBottom: 12 },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  modalBox: {
    width: "90%",
    maxWidth: 360,
    backgroundColor: "#fff",
    padding: 25,
    borderRadius: 16,
  },
  modalTitle: { fontSize: 20, fontWeight: "bold", marginBottom: 6 },
  modalSubtitle: { color: "#555", marginBottom: 20, textAlign: "center" },
  modalButtons: { flexDirection: "row" },
  modalCancel: {
    flex: 1,
    padding: 12,
    backgroundColor: "#ddd",
    borderRadius: 10,
    marginRight: 8,
  },
  modalDelete: {
    flex: 1,
    padding: 12,
    backgroundColor: "red",
    borderRadius: 10,
    marginLeft: 8,
  },
  modalCancelText: { textAlign: "center", fontWeight: "500" },
  modalDeleteText: { textAlign: "center", fontWeight: "700", color: "white" },
});
