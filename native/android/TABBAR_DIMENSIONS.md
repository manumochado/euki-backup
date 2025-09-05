# 📱 **DIMENSIONES COMPLETAS DE LA TABBAR - Euki Android**

## 🎯 **Resumen de Dimensiones**

### **📏 Altura Total de la TabBar**
- **Valor**: `@dimen/tab_bar_height` = **75dp**
- **Archivo**: `app/src/main/res/values/dimens.xml` (línea 78)
- **Archivo**: `app/src/main/res/values-xhdpi/dimens.xml` (línea 78)

### **🔧 Padding de la TabBar**
- **Valor**: `@dimen/tab_bar_padding` = **7dp**
- **Archivo**: `app/src/main/res/values/dimens.xml` (línea 77)
- **Archivo**: `app/src/main/res/values-xhdpi/dimens.xml` (línea 77)

## 🎨 **Dimensiones de los Iconos**

### **📐 Tamaño de Iconos**
- **Valor**: `@dimen/dimen_x4_6` = **24dp**
- **Archivo**: `app/src/main/res/layout/layout_tabbar_item.xml` (líneas 28-29)
- **Aplicado a**: `ImageView` del icono (`iv_icon`)

### **📍 Posicionamiento de Iconos**
- **Centrado**: Horizontal y vertical
- **Layout**: `RelativeLayout` con `android:layout_centerHorizontal="true"`

## 📝 **Especificaciones de Texto (Labels)**

### **🔤 Estilos de Texto**

#### **NavTextNormal (Tab no seleccionada)**
```xml
<style name="NavTextNormal">
    <item name="android:gravity">center_horizontal</item>
    <item name="android:textStyle">normal</item>
    <item name="android:textSize">10sp</item>
    <item name="android:textColor">@android:color/black</item>
</style>
```

#### **NavTextSelected (Tab seleccionada)**
```xml
<style name="NavTextSelected">
    <item name="android:gravity">center_horizontal</item>
    <item name="android:textStyle">normal</item>
    <item name="android:textSize">10sp</item>
    <item name="android:textColor">@android:color/black</item>
</style>
```

**Archivo**: `app/src/main/res/values/styles.xml` (líneas 135-142)

### **🔤 Fuente del Texto**
- **Fuente**: **Fuente por defecto del sistema Android** (no especificada explícitamente)
- **Hereda de**: `Theme.AppCompat.Light.DarkActionBar` → `AppTheme` → `MainTheme`
- **Comportamiento**: Se usa la fuente estándar del sistema (Roboto en la mayoría de dispositivos)
- **Nota**: No hay `android:fontFamily` especificado, por lo que se usa la fuente del tema padre

### **📏 Espaciado del Texto**
- **Margen superior**: `3dp` (línea 40 en `layout_tabbar_item.xml`)
- **Separador**: `4dp` de altura (línea 32 en `layout_tabbar_item.xml`)

## 🏗️ **Estructura del Layout**

### **📱 Layout Principal**
- **Archivo**: `app/src/main/res/layout/layout_tabbar.xml`
- **Tipo**: `RelativeLayout`
- **Altura**: `@dimen/tab_bar_height` (75dp)

### **🔧 Layout de Item Individual**
- **Archivo**: `app/src/main/res/layout/layout_tabbar_item.xml`
- **Tipo**: `RelativeLayout`
- **Peso**: `android:layout_weight="1"` (distribución equitativa)

### **📐 Organización de Elementos**
```
┌─────────────────────────────────────┐
│           TabBar (75dp)            │
├─────────────────────────────────────┤
│  Tab1  │  Tab2  │  Tab3  │  Tab4  │
│ (24dp) │ (24dp) │ (24dp) │ (24dp) │
│ Label1 │ Label2 │ Label3 │ Label4 │
│ (10sp) │ (10sp) │ (10sp) │ (10sp) │
└─────────────────────────────────────┘
```

## 🎨 **Colores y Estados**

### **🎯 Estados de Selección**
- **Normal**: Icono `imageResNormal` + texto negro
- **Seleccionado**: Icono `imageResSelected` + texto negro + background visible

### **🔍 Background de Selección**
- **Archivo**: `@drawable/ic_nav_background`
- **Visibilidad**: Solo visible cuando `mIsSelected = true`

## 📱 **Responsive Design**

### **📐 Diferentes Densidades de Pantalla**
- **values/dimens.xml**: Densidad estándar
- **values-xhdpi/dimens.xml**: Densidad extra alta (ajustes automáticos)

### **🔄 Adaptación Automática**
- Los tamaños se ajustan automáticamente según la densidad de pantalla
- Mantiene proporciones consistentes en todos los dispositivos

## 🛠️ **Implementación Técnica**

### **📁 Archivos Clave**
1. **Layout principal**: `layout_tabbar.xml`
2. **Layout de item**: `layout_tabbar_item.xml`
3. **Estilos**: `styles.xml`
4. **Dimensiones**: `dimens.xml`
5. **Clase Java**: `NavBar.java` y `NavBarItem.java`

### **🔧 Métodos de Control**
- `setCurrentItem(int position)`: Cambio con listener
- `setCurrentItemVisually(int position)`: Solo cambio visual
- `updateUIElements()`: Actualización de estados

## 📊 **Resumen de Valores Clave**

| Elemento | Valor | Unidad | Archivo |
|----------|-------|--------|---------|
| **Altura total** | 75 | dp | `dimens.xml` |
| **Padding** | 7 | dp | `dimens.xml` |
| **Iconos** | 24 | dp | `layout_tabbar_item.xml` |
| **Texto** | 10 | sp | `styles.xml` |
| **Fuente** | Sistema (Roboto) | - | Hereda de tema |
| **Separador** | 4 | dp | `layout_tabbar_item.xml` |
| **Margen texto** | 3 | dp | `layout_tabbar_item.xml` |

## 🎯 **Uso en React Native**

### **📱 Navegación desde RN**
```javascript
import { NativeModules } from 'react-native';
const { EukiNavigationBridge } = NativeModules;

// Navegar a Cycle (tab 0)
EukiNavigationBridge.navigateToCycle();

// Navegar a Calendar (tab 1)
EukiNavigationBridge.navigateToCalendar();

// Navegar a Home (tab 3)
EukiNavigationBridge.navigateToHome();

// Navegar a Settings (tab 4)
EukiNavigationBridge.navigateToSettings();
```

### **🔄 Flujo de Navegación**
1. React Native llama al bridge
2. Bridge abre MainActivity con `selected_tab` extra
3. MainActivity actualiza la NavBar visualmente
4. Se muestra la tab correspondiente como activa
