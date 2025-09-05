# Uso del Módulo Nativo para React Native

## Obtener el Timestamp del Último Periodo

El módulo nativo `EukiNavigation` ahora incluye un método para obtener el timestamp del primer día del último periodo registrado.

### Método Disponible

```javascript
import { NativeModules } from 'react-native';

const { EukiNavigation } = NativeModules;

// Obtener el timestamp del último periodo
EukiNavigation.getLastPeriodTimestamp()
  .then(timestamp => {
    if (timestamp) {
      console.log('Timestamp del último periodo:', timestamp);
      const date = new Date(timestamp);
      console.log('Fecha del último periodo:', date.toISOString());
    } else {
      console.log('No hay periodos registrados');
    }
  })
  .catch(error => {
    console.error('Error al obtener el timestamp:', error);
  });
```

### Ejemplo de Uso Completo

```javascript
import React, { useEffect, useState } from 'react';
import { View, Text, NativeModules } from 'react-native';

const { EukiNavigation } = NativeModules;

const MyComponent = () => {
  const [lastPeriodDate, setLastPeriodDate] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getLastPeriodTimestamp();
  }, []);

  const getLastPeriodTimestamp = async () => {
    try {
      setLoading(true);
      const timestamp = await EukiNavigation.getLastPeriodTimestamp();
      
      if (timestamp) {
        const date = new Date(timestamp);
        setLastPeriodDate(date);
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View>
      {loading ? (
        <Text>Cargando...</Text>
      ) : lastPeriodDate ? (
        <Text>
          Último periodo: {lastPeriodDate.toLocaleDateString()}
        </Text>
      ) : (
        <Text>No hay periodos registrados</Text>
      )}
    </View>
  );
};

export default MyComponent;
```

### Información Técnica

- **Tipo de retorno**: `Promise<number | null>`
- **Timestamp**: En milisegundos desde epoch (compatible con `new Date()`)
- **Valor null**: Si no hay periodos registrados
- **Error**: Si hay un problema al obtener los datos

### Notas

- El timestamp corresponde al primer día del último periodo registrado
- Los datos se obtienen desde la base de datos local de Android
- El método es asíncrono y debe ser llamado con `await` o `.then()` 