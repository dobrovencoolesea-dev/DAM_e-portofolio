import { useState, useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { login, getMe } from './api/auth';
import { saveToken, loadToken, clearToken } from './storage/tokenStorage';
import { loadNotes, saveNotes } from './storage/notesStorage';
import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import NotesScreen from './screens/NotesScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const [user, setUser] = useState(null);
  // ready = am terminat de verificat dacă există o sesiune salvată
  const [ready, setReady] = useState(false);
  const [notes, setNotes] = useState([]);
  // notesLoaded = notițele au fost citite din stocare
  const [notesLoaded, setNotesLoaded] = useState(false);

  // --- Sesiunea: restaurare la pornire (GET /auth/me) ---
  useEffect(() => {
    async function restoreSession() {
      try {
        const token = await loadToken();
        if (token) {
          setUser(await getMe(token));
        }
      } catch {
        // token expirat sau invalid: îl ștergem și rămânem la login
        await clearToken();
      } finally {
        setReady(true);
      }
    }
    restoreSession();
  }, []);

  // чтение заметок при входе
useEffect(() => {
  if (!user) return;
  let cancelled = false;
  loadNotes(user.id).then((list) => {
    if (!cancelled) {
      setNotes(list);
      setNotesLoaded(true);
    }
  });
  return () => {
    cancelled = true;
  };
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [user?.id]);

// сохранение, только после чтения
useEffect(() => {
  if (user && notesLoaded) saveNotes(user.id, notes);
}, [user, notes, notesLoaded]);

  const handleLogout = async () => {
    await clearToken();
    setUser(null);
    setNotes([]); // golim doar starea din memorie; datele rămân salvate
    setNotesLoaded(false);
  };

  const addNote = (text) => {
    setNotes((prev) => [{ id: String(Date.now()), text }, ...prev]);
  };

  const deleteNote = (id) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  // până nu știm dacă există sesiune, nu arătăm formularul de login
  if (!ready) {
    return (
      <View style={{ flex: 1, justifyContent: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {user ? (
          <>
            <Stack.Screen name="Home" options={{ title: 'Profil' }}>
              {(props) => (
                <HomeScreen {...props} user={user} noteCount={notes.length} onLogout={handleLogout} />
              )}
            </Stack.Screen>
            <Stack.Screen name="Notes" options={{ title: 'Notițe' }}>
              {(props) => (
                <NotesScreen
                  {...props}
                  notes={notes}
                  loaded={notesLoaded}
                  onAdd={addNote}
                  onDelete={deleteNote}
                />
              )}
            </Stack.Screen>
          </>
        ) : (
          <Stack.Screen name="Login" options={{ title: 'Autentificare' }}>
            {(props) => <LoginScreen {...props} onLogin={handleLogin} />}
          </Stack.Screen>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}


