// /app/note/[id].tsx
import { Camera } from "expo-camera";
import * as ImagePicker from "expo-image-picker";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useNotes } from "../../hooks/NotesContext";

export default function NoteDetail() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { notes, getNote, updateNote, deleteNote } = useNotes();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imageUris, setImageUris] = useState<string[]>([]);
  const [deleteImageIndex, setDeleteImageIndex] = useState<number | null>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState(false);

  // -------------------------------
  // Cargar nota inicial
  // -------------------------------
  useEffect(() => {
    const current = getNote(id as string);
    if (current) {
      setTitle(current.title ?? "");
      setDescription(current.description ?? "");
      setImageUris(current.imageUris ?? []);
    }
  }, [notes, id]);

  // -------------------------------
  // Pedir permisos
  // -------------------------------
  useEffect(() => {
    (async () => {
      const cam = await Camera.requestCameraPermissionsAsync();
      setHasCameraPermission(cam.status === "granted");

      await ImagePicker.requestMediaLibraryPermissionsAsync();
    })();
  }, []);

  // -------------------------------
  // Agregar foto desde galería
  // -------------------------------
  async function addPhoto() {
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });
    if (res.canceled || !res.assets?.[0]?.uri) return;

    const updated = [...imageUris, res.assets[0].uri];
    setImageUris(updated);
    await updateNote(id as string, { imageUris: updated });
  }

  // -------------------------------
  // Tomar foto con cámara
  // -------------------------------
  async function takePhoto() {
    if (!hasCameraPermission) {
      Alert.alert("Permiso denegado", "No se puede acceder a la cámara");
      return;
    }

    const res = await ImagePicker.launchCameraAsync({
      quality: 1,
    });
    if (res.canceled || !res.assets?.[0]?.uri) return;

    const updated = [...imageUris, res.assets[0].uri];
    setImageUris(updated);
    await updateNote(id as string, { imageUris: updated });
  }

  // -------------------------------
  // Guardar cambios
  // -------------------------------
  async function saveChanges() {
    if (!title.trim()) return;

    await updateNote(id as string, { title, description, imageUris });
    Alert.alert("Guardado", "Cambios guardados correctamente");
  }

  // -------------------------------
  // Eliminar nota completa
  // -------------------------------
  function removeNote() {
    Alert.alert("Eliminar nota", "¿Querés eliminar esta nota?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Eliminar",
        style: "destructive",
        onPress: async () => {
          await deleteNote(id as string);
          router.replace("/"); // volver al home
        },
      },
    ]);
  }

  return (
    <ScrollView style={{ padding: 16 }}>
      <Text style={styles.header}>Editar Nota</Text>

      {/* Título */}
      <TextInput
        value={title}
        onChangeText={setTitle}
        placeholder="Título"
        style={styles.input}
      />

      {/* Descripción */}
      <TextInput
        value={description}
        onChangeText={setDescription}
        multiline
        placeholder="Descripción"
        style={[styles.input, { minHeight: 80 }]}
      />

      {/* Botones Agregar / Tomar Foto */}
      <View style={{ flexDirection: "row", gap: 12, marginBottom: 16 }}>
        <TouchableOpacity onPress={addPhoto} style={styles.actionButton}>
          <Text style={styles.actionButtonText}>Galería</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={takePhoto} style={styles.actionButton}>
          <Text style={styles.actionButtonText}>Cámara</Text>
        </TouchableOpacity>
      </View>

      {/* Lista de imágenes */}
      <View style={{ gap: 12 }}>
        {imageUris.map((uri, idx) => (
          <View key={idx}>
            <Image source={{ uri }} style={styles.image} />
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => setDeleteImageIndex(idx)}
            >
              <Text style={styles.deleteButtonText}>Eliminar foto</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>

      {/* Guardar cambios */}
      <TouchableOpacity onPress={saveChanges} style={styles.saveButton}>
        <Text style={styles.saveButtonText}>Guardar cambios</Text>
      </TouchableOpacity>

      {/* Eliminar nota */}
      <TouchableOpacity onPress={removeNote} style={styles.deleteNoteButton}>
        <Text style={styles.saveButtonText}>Eliminar Nota</Text>
      </TouchableOpacity>

      {/* Volver */}
      <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
        <Text style={styles.backButtonText}>Volver</Text>
      </TouchableOpacity>

      {/* Modal eliminar foto */}
      {deleteImageIndex !== null && (
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalText}>¿Eliminar esta foto?</Text>
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.modalCancel}
                onPress={() => setDeleteImageIndex(null)}
              >
                <Text style={{ textAlign: "center" }}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.modalDelete}
                onPress={async () => {
                  const updated = imageUris.filter(
                    (_, idx) => idx !== deleteImageIndex
                  );
                  setImageUris(updated);
                  await updateNote(id as string, { imageUris: updated });
                  setDeleteImageIndex(null);
                }}
              >
                <Text style={{ color: "white", textAlign: "center" }}>
                  Eliminar
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}
    </ScrollView>
  );
}

// -------------------------------
// Estilos visualmente mejorados
// -------------------------------
const styles = StyleSheet.create({
  header: { fontSize: 24, fontWeight: "bold", marginBottom: 16, color: "#222" },
  input: {
    borderBottomWidth: 1,
    borderColor: "#ccc",
    fontSize: 18,
    marginBottom: 12,
    paddingBottom: 6,
  },
  actionButton: {
    flex: 1,
    backgroundColor: "#000",
    padding: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  actionButtonText: { color: "#fff", fontWeight: "600" },
  image: {
    width: "100%",
    height: 220,
    borderRadius: 14,
    backgroundColor: "#eee",
  },
  deleteButton: {
    backgroundColor: "#ff4d4d",
    padding: 10,
    borderRadius: 10,
    marginTop: 6,
  },
  deleteButtonText: { color: "#fff", textAlign: "center", fontWeight: "600" },
  saveButton: {
    backgroundColor: "#28a745",
    padding: 14,
    borderRadius: 12,
    marginTop: 20,
  },
  saveButtonText: { color: "#fff", textAlign: "center", fontWeight: "600" },
  deleteNoteButton: {
    backgroundColor: "#dc3545",
    padding: 14,
    borderRadius: 12,
    marginTop: 12,
  },
  backButton: {
    backgroundColor: "#6c757d",
    padding: 14,
    borderRadius: 12,
    marginTop: 12,
  },
  backButtonText: { color: "#fff", textAlign: "center", fontWeight: "600" },

  // Modal
  modalOverlay: {
    position: "absolute",
    inset: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  modalBox: {
    backgroundColor: "white",
    padding: 22,
    borderRadius: 14,
    width: "90%",
    maxWidth: 380,
  },
  modalText: {
    fontSize: 18,
    textAlign: "center",
    marginBottom: 14,
    color: "#222",
  },
  modalButtons: { flexDirection: "row", justifyContent: "space-between" },
  modalCancel: {
    padding: 12,
    backgroundColor: "#ccc",
    borderRadius: 8,
    flex: 1,
    marginRight: 6,
  },
  modalDelete: {
    padding: 12,
    backgroundColor: "#dc3545",
    borderRadius: 8,
    flex: 1,
    marginLeft: 6,
  },
});
