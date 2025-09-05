package com.kollectivemobile.euki.ui.rn;

import android.app.Activity;
import android.util.Log;
import android.view.View;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.Promise;
import com.kollectivemobile.euki.R;
import com.kollectivemobile.euki.App;
import com.kollectivemobile.euki.manager.CycleManager;

public class EukiNavigationModule extends ReactContextBaseJavaModule {
    private final ReactApplicationContext reactContext;

    public EukiNavigationModule(ReactApplicationContext reactContext) {
        super(reactContext);
        this.reactContext = reactContext;
    }

    @Override
    public String getName() {
        return "EukiNavigation";
    }

    @ReactMethod
    public void dismiss() {
        Activity currentActivity = getCurrentActivity();
        if (currentActivity != null) {
            currentActivity.finish();  
        }
    }

    @ReactMethod
    public void setNavBarVisible(boolean visible) {
        // DESHABILITADO TEMPORALMENTE - CAUSA PARPADEOS EN WEBVIEWS
        Log.d("EukiNavigation", "setNavBarVisible llamado con: " + visible + " - DESHABILITADO PARA EVITAR PARPADEOS");
        
        // Activity currentActivity = getCurrentActivity();
        // if (currentActivity instanceof ReactNativeActivity) {
        //     ReactNativeActivity activity = (ReactNativeActivity) currentActivity;
        //     activity.runOnUiThread(() -> {
        //         View navBar = activity.findViewById(R.id.bottom_nav_bar);
        //         if (navBar != null) {
        //             navBar.setVisibility(visible ? View.VISIBLE : View.GONE);
        //         }
        //     });
        // }
    }

    @ReactMethod
    public void getLastPeriodTimestamp(Promise promise) {
        System.out.println("=== REACT NATIVE: Método getLastPeriodTimestamp llamado ===");
        
        // Fecha hardcodeada para pruebas: 15 de enero de 2024
        java.util.Date hardcodedDate = new java.util.Date(2024, 0, 15); // Año, Mes (0-11), Día
        Long hardcodedTimestamp = hardcodedDate.getTime();
        
        System.out.println("=== REACT NATIVE: Fecha hardcodeada: " + hardcodedDate + " ===");
        System.out.println("=== REACT NATIVE: Timestamp hardcodeado: " + hardcodedTimestamp + " ===");
        

        
        promise.resolve(hardcodedTimestamp);
    }

    @ReactMethod
    public void getLatestBleedingTrackingFromSettings(Promise promise) {
        System.out.println("=== REACT NATIVE: Método getLatestBleedingTrackingFromSettings llamado ===");
        
        try {
            App app = (App) getReactApplicationContext().getApplicationContext();
            com.kollectivemobile.euki.manager.AppSettingsManager appSettingsManager = app.getAppComponent().getAppSettingsManager();
            
            java.util.Date latestBleedingDate = appSettingsManager.latestBleedingTracking();
            
            if (latestBleedingDate != null) {
                Long timestamp = latestBleedingDate.getTime();
                System.out.println("=== REACT NATIVE: latestBleedingTracking desde settings: " + latestBleedingDate + " ===");
                System.out.println("=== REACT NATIVE: Timestamp desde settings: " + timestamp + " ===");
                

                
                promise.resolve(timestamp);
            } else {
                System.out.println("=== REACT NATIVE: No hay latestBleedingTracking en settings ===");
                promise.resolve(0);
            }
        } catch (Exception e) {
            System.out.println("=== REACT NATIVE: Error al obtener latestBleedingTracking: " + e.getMessage() + " ===");
            promise.reject("ERROR", e.getMessage());
        }
    }

    @ReactMethod
    public void getLatestBleedingTracking(Promise promise) {
        System.out.println("=== REACT NATIVE: Método getLatestBleedingTracking llamado ===");
        System.out.println("=== REACT NATIVE: getLatestBleedingTracking - PROMESA RECIBIDA ===");
        
        // Fecha hardcodeada para pruebas: 15 de enero de 2024
        java.util.Date hardcodedDate = new java.util.Date(2024, 0, 15); // Año, Mes (0-11), Día
        Long hardcodedTimestamp = hardcodedDate.getTime();
        
        System.out.println("=== REACT NATIVE: latestBleedingTracking - Fecha hardcodeada: " + hardcodedDate + " ===");
        System.out.println("=== REACT NATIVE: latestBleedingTracking - Timestamp hardcodeado: " + hardcodedTimestamp + " ===");
        

        
        promise.resolve(hardcodedTimestamp);
    }

    @ReactMethod
    public void getLatestBleedingTrackingSync(Promise promise) {
        System.out.println("=== REACT NATIVE: Método getLatestBleedingTrackingSync llamado ===");
        
        // Fecha hardcodeada para pruebas: 15 de enero de 2024
        java.util.Date hardcodedDate = new java.util.Date(2024, 0, 15); // Año, Mes (0-11), Día
        Long hardcodedTimestamp = hardcodedDate.getTime();
        
        System.out.println("=== REACT NATIVE: getLatestBleedingTrackingSync - Timestamp hardcodeado: " + hardcodedTimestamp + " ===");
        

        
        promise.resolve(hardcodedTimestamp);
    }
}
