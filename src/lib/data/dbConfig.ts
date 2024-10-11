import RNFS from 'react-native-fs';
import SQLite from 'react-native-sqlite-storage';
import { Platform } from 'react-native';

SQLite.enablePromise(true);

const EXPECTED_DB_SIZE = 1500000;

const copyDatabaseFile = async () => {
  const dbPath = `${RNFS.LibraryDirectoryPath}/LocalDatabase/data.db`;
  const androidDbPath = `${RNFS.DocumentDirectoryPath}/data.db`;

  const targetDbPath = Platform.OS === 'android' ? androidDbPath : dbPath;

  const fileExists = await RNFS.exists(targetDbPath);
  if (fileExists) {
    const fileStats = await RNFS.stat(targetDbPath);
    if (fileStats.size >= EXPECTED_DB_SIZE) {
      return null;
    } else {
      await RNFS.unlink(targetDbPath);
    }
  }

  try {
    const sourcePath =
      Platform.OS === 'android' ? 'data.db' : `${RNFS.MainBundlePath}/data.db`;

    if (Platform.OS === 'android') {
      await RNFS.copyFileAssets(sourcePath, targetDbPath);
    } else {
      await RNFS.copyFile(sourcePath, targetDbPath);
    }

    const fileStats = await RNFS.stat(targetDbPath);
    if (fileStats.size < EXPECTED_DB_SIZE) {
      throw new Error(`Error: Tamaño de archivo incorrecto: ${fileStats.size}`);
    }

    return targetDbPath;
  } catch (error) {
    throw error;
  }
};

const openDatabase = async () => {
  try {
    await copyDatabaseFile();

    const db =
      Platform.OS === 'android'
        ? await SQLite.openDatabase({
            name: `${RNFS.DocumentDirectoryPath}/data.db`,
            location: 'default',
            createFromLocation: 1,
          })
        : await SQLite.openDatabase({ name: 'data.db', location: 'default' });

    return db;
  } catch (error) {
    throw error;
  }
};

export { copyDatabaseFile, openDatabase };
