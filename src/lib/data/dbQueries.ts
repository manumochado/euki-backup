import { openDatabase } from './dbConfig';
import SQLite from 'react-native-sqlite-storage';

import { UserLocation } from '@/lib/utils/types';

export const getZipCodeByZip = async (zip: string): Promise<UserLocation | null> => {
  let db: SQLite.SQLiteDatabase | null = null;
  
  try {
    db = await openDatabase();

    return new Promise<UserLocation | null>((resolve, reject) => {
      if (!db) {
        reject(new Error('Database connection is null'));
        return;
      }

      db.transaction(
        tx => {
          tx.executeSql(
            'SELECT * FROM zip_codes WHERE zip = ?',
            [zip],
            (_, results) => {
              if (results.rows.length === 0) {
                resolve(null);
                return;
              }

              const zipCodes: UserLocation[] = [];
              for (let i = 0; i < results.rows.length; i++) {
                zipCodes.push(results.rows.item(i));
              }
              resolve(zipCodes[0]);
            },
            (_, error) => {
              reject(error);
              return false;
            }
          );
        },
        error => {
          reject(error);
        },
        () => {
          if (db) {
            db.close().catch(() => {
              // Silently handle close error
            });
          }
        }
      );
    });
  } catch (error) {
    if (db) {
      try {
        await db.close();
      } catch (closeError) {
        // Silently handle close error
      }
    }
    throw error;
  }
};
