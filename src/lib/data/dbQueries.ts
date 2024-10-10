import { openDatabase } from './dbConfig';
import SQLite from 'react-native-sqlite-storage';

interface ZipCode {
  zip: string;
  lat: string;
  lng: string;
  city: string;
  state_name: string;
}

export const getZipCodeByZip = async (zip: string): Promise<ZipCode[]> => {
  const db = await openDatabase();

  return new Promise(async (outerResolve, outerReject) => {
    try {
      await db.transaction(async transaction => {
        const queryResults = await new Promise<SQLite.ResultSet>(
          (innerResolve, innerReject) => {
            transaction.executeSql(
              'SELECT * FROM zip_codes WHERE zip = ?',
              [zip],
              (_, results) => innerResolve(results),
              (_, error) => innerReject(error),
            );
          },
        );

        const zipCodes: ZipCode[] = [];
        for (let i = 0; i < queryResults.rows.length; i++) {
          zipCodes.push(queryResults.rows.item(i));
        }

        // Resuelve la promesa con los resultados
        outerResolve(zipCodes);
      });

      // Cierra la base de datos después de la transacción
      db.close(
        () => {
          console.log('Base de datos cerrada correctamente');
        },
        error => {
          console.error('Error al cerrar la base de datos:', error);
        },
      );
    } catch (error) {
      outerReject(error);
    }
  });
};
