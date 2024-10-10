import RNFS from 'react-native-fs';
import SQLite from 'react-native-sqlite-storage';
import { Platform } from 'react-native'; // Importamos Platform para diferenciar entre iOS y Android

SQLite.enablePromise(true);

const EXPECTED_DB_SIZE = 1724416; // Tamaño esperado de la base de datos

// Función para copiar la base de datos si es necesario
const copyDatabaseFile = async () => {
  const dbPath = `${RNFS.LibraryDirectoryPath}/LocalDatabase/data.db`; // iOS sigue usando LibraryDirectoryPath

  // Para Android usamos DocumentDirectoryPath
  const androidDbPath = `${RNFS.DocumentDirectoryPath}/data.db`;

  const targetDbPath = Platform.OS === 'android' ? androidDbPath : dbPath;

  // Verificar si el archivo ya está copiado y su tamaño es correcto
  const fileExists = await RNFS.exists(targetDbPath);
  if (fileExists) {
    const fileStats = await RNFS.stat(targetDbPath);
    if (fileStats.size === EXPECTED_DB_SIZE) {
      console.log(
        'La base de datos ya está copiada y tiene el tamaño correcto',
      );
      return null; // La base de datos ya existe y no necesita ser copiada de nuevo
    } else {
      // El tamaño es incorrecto, eliminamos el archivo para copiarlo nuevamente
      console.warn(
        'El tamaño de la base de datos es incorrecto. Eliminando para copiar nuevamente...',
      );
      await RNFS.unlink(targetDbPath);
    }
  }

  try {
    // Copiamos la base de datos desde el bundle de la aplicación
    const sourcePath =
      Platform.OS === 'android' ? 'data.db' : `${RNFS.MainBundlePath}/data.db`; // iOS usa MainBundlePath, Android usa assets
    await RNFS.copyFileAssets(sourcePath, targetDbPath); // Copiar desde la ubicación correcta

    console.log('Base de datos copiada correctamente a:', targetDbPath);

    // Verificar el tamaño del archivo copiado
    const fileStats = await RNFS.stat(targetDbPath);
    if (fileStats.size !== EXPECTED_DB_SIZE) {
      throw new Error(
        `Error: Tamaño de archivo incorrecto después de copiar: ${fileStats.size}`,
      );
    }

    return targetDbPath; // La base de datos fue copiada correctamente
  } catch (error) {
    console.error('Error al copiar la base de datos:', error);
    throw error;
  }
};

// Función para abrir la base de datos cuando la necesites
const openDatabase = async () => {
  try {
    await copyDatabaseFile(); // Copiar la base de datos si es necesario antes de abrirla
    const db = await SQLite.openDatabase({
      name: 'data.db', // Usar el nombre correcto para Android e iOS
      location: 'default', // iOS usa 'Library', en Android usamos 'default',
      createFromLocation: 1,
    });
    console.log('Base de datos abierta correctamente');
    return db;
  } catch (error) {
    console.error('Error al abrir la base de datos:', error);
    throw error;
  }
};

export { copyDatabaseFile, openDatabase }; // Exportamos ambas funciones
