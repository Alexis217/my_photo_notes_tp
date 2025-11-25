import { Stack } from "expo-router";
import { NotesProvider } from "../hooks/NotesContext";

export default function RootLayout() {
  return (
    <NotesProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </NotesProvider>
  );
}
