import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { NotesProvider } from './context/NotesContext';
import RootNavigator from './navigation/RootNavigator';

// Ordinea contează: NotesProvider folosește useAuth, deci stă în interiorul AuthProvider
export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <NotesProvider>
          <RootNavigator />
        </NotesProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}