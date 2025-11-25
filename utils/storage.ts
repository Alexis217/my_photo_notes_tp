import AsyncStorage from "@react-native-async-storage/async-storage";
import { PhotoNote } from "../types/types";

const STORAGE_KEY = "@photo_notes_v1";

// --- NUEVO: función que repara notas ---
function repairNotes(list: PhotoNote[]): PhotoNote[] {
  return list.map((n) => ({
    ...n,
    imageUri: typeof n.imageUri === "string" ? n.imageUri : null,
  }));
}

export async function loadNotes(): Promise<PhotoNote[]> {
  try {
    const s = await AsyncStorage.getItem(STORAGE_KEY);
    if (!s) return [];

    const parsed = JSON.parse(s) as PhotoNote[];

    // --- NUEVO: reparamos notas antes de devolverlas ---
    const fixed = repairNotes(parsed);

    // --- NUEVO: guardamos la versión reparada ---
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(fixed));

    return fixed;
  } catch (e) {
    console.error("Error loading notes", e);
    return [];
  }
}

export async function saveNotes(notes: PhotoNote[]) {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  } catch (e) {
    console.error("Error saving notes", e);
  }
}
