import { openDatabase } from './dbConfig';
import SQLite from 'react-native-sqlite-storage';

import { UserLocation } from '@/lib/utils/types';

export const getZipCodeByZip = async (zip: string): Promise<UserLocation> => {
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

        const zipCodes: UserLocation[] = [];
        for (let i = 0; i < queryResults.rows.length; i++) {
          zipCodes.push(queryResults.rows.item(i));
        }

        outerResolve(zipCodes[0]);
      });

      db.close();
    } catch (error) {
      outerReject(error);
    }
  });
};
