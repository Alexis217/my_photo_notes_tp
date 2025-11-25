import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";

export type Note = {
  id: string;
  title: string;
  description: string;
  imageUris: string[];
  createdAt: number; // <-- agregado
};

type NotesContextType = {
  notes: Note[];
  createNote: (data: Omit<Note, "id" | "createdAt">) => Promise<Note>;
  updateNote: (id: string, updatedData: Partial<Note>) => Promise<void>;
  getNote: (id: string) => Note | undefined;
  deleteNote: (id: string) => Promise<void>; // <-- corregido
};

const NotesContext = createContext<NotesContextType | undefined>(undefined);

export function NotesProvider({ children }: { children: React.ReactNode }) {
  const [notes, setNotes] = useState<Note[]>([]);

  useEffect(() => {
    (async () => {
      const saved = await AsyncStorage.getItem("notes");
      if (saved) setNotes(JSON.parse(saved));
    })();
  }, []);

  async function saveNotes(updated: Note[]) {
    setNotes(updated);
    await AsyncStorage.setItem("notes", JSON.stringify(updated));
  }

  function generateId() {
    return Date.now().toString() + Math.random().toString(36).slice(2);
  }

  async function createNote(data: Omit<Note, "id" | "createdAt">) {
    const newNote: Note = {
      id: generateId(),
      createdAt: Date.now(),
      ...data,
    };

    const updated = [...notes, newNote];
    await saveNotes(updated);
    return newNote;
  }

  async function updateNote(id: string, updatedData: Partial<Note>) {
    const updated = notes.map((n) =>
      n.id === id ? { ...n, ...updatedData } : n
    );
    await saveNotes(updated);
  }

  async function deleteNote(id: string) {
    const filtered = notes.filter((n) => n.id !== id);
    await saveNotes(filtered);
  }

  function getNote(id: string) {
    return notes.find((n) => n.id === id);
  }

  return (
    <NotesContext.Provider
      value={{ notes, createNote, updateNote, getNote, deleteNote }}
    >
      {children}
    </NotesContext.Provider>
  );
}

export function useNotes() {
  const context = useContext(NotesContext);
  if (!context) throw new Error("useNotes must be used within a NotesProvider");
  return context;
}
