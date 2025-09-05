package com.kollectivemobile.euki.ui.rn;

import android.app.Activity;
import android.content.Intent;
import android.util.Log;

import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.kollectivemobile.euki.ui.main.MainActivity;
import com.kollectivemobile.euki.ui.track.TrackActivity;
import com.kollectivemobile.euki.manager.CalendarManager;
import com.kollectivemobile.euki.model.database.entity.CalendarItem;
import com.kollectivemobile.euki.networking.EukiCallback;
import com.kollectivemobile.euki.networking.ServerError;
import com.kollectivemobile.euki.App;

import java.util.Date;
import javax.inject.Inject;

public class EukiNavigationBridge extends ReactContextBaseJavaModule {
    private final ReactApplicationContext reactContext;
    private static final String TAG = "EukiNavigationBridge";
    
    @Inject CalendarManager mCalendarManager;

    public EukiNavigationBridge(ReactApplicationContext reactContext) {
        super(reactContext);
        this.reactContext = reactContext;
        // Inyectar dependencias
        ((App) reactContext.getApplicationContext()).getAppComponent().inject(this);
    }

    @Override
    public String getName() {
        return "EukiNavigationBridge";
    }

    @ReactMethod
    public void navigateToNativeTab(int tabIndex) {
        Log.d(TAG, "[NATIVE_FLOW] navigateToNativeTab(): solicitado tabIndex=" + tabIndex);

        Activity currentActivity = getCurrentActivity();
        Log.d(TAG, "[NATIVE_FLOW] navigateToNativeTab(): currentActivity=" + (currentActivity != null ? currentActivity.getClass().getSimpleName() : "null"));
        
        if (tabIndex == 2) {
            // Abrir TrackActivity directamente usando application context para evitar dependencias del Activity actual
            Log.d(TAG, "[NATIVE_FLOW] navigateToNativeTab(): lanzando TrackActivity con NEW_TASK");
            android.content.Context appCtx = reactContext.getApplicationContext();
            Intent intent = new Intent(appCtx, TrackActivity.class);
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            appCtx.startActivity(intent);
            return;
        }

        // Para tabs 0, 1, 3, 4 - navegación optimizada
        Intent intent = new Intent(reactContext.getApplicationContext(), MainActivity.class);
        intent.putExtra("selected_tab", tabIndex);
        
        // Optimización: para tabs principales usar flags más rápidos
        if (tabIndex <= 1) {
            // Tabs 0 y 1: máxima velocidad
            intent.addFlags(Intent.FLAG_ACTIVITY_REORDER_TO_FRONT | Intent.FLAG_ACTIVITY_NO_ANIMATION);
        } else {
            // Tabs 3 y 4: velocidad normal
            intent.addFlags(Intent.FLAG_ACTIVITY_REORDER_TO_FRONT);
        }
        
        // Iniciar actividad
        if (currentActivity instanceof ReactNativeActivity) {
            ReactNativeActivity reactActivity = (ReactNativeActivity) currentActivity;
            Log.d(TAG, "[NATIVE_FLOW] navigateToNativeTab(): navegando a MainActivity (RN Activity) para tab " + tabIndex);
            reactActivity.startActivity(intent);
            // Transición súper natural como cambio de tab
            reactActivity.overridePendingTransition(android.R.anim.fade_in, android.R.anim.fade_out);
            reactActivity.finish();
        } else {
            Log.d(TAG, "[NATIVE_FLOW] navigateToNativeTab(): navegando a MainActivity (app ctx) para tab " + tabIndex);
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            reactContext.getApplicationContext().startActivity(intent);
        }
    }
    
    // Eliminar el método showDailyLog ya que no se usa más

    @ReactMethod
    public void navigateToHome() {
        navigateToNativeTab(3); // HomeFragment está en posición 3
    }

    @ReactMethod
    public void navigateToCalendar() {
        navigateToNativeTab(1); // CalendarFragment está en posición 1
    }

    @ReactMethod
    public void navigateToCycle() {
        navigateToNativeTab(0); // Tab 0 abre CycleFragment (resumen del día)
    }

    @ReactMethod
    public void navigateToSettings() {
        navigateToNativeTab(4); // PrivacyFragment está en posición 4
    }

    @ReactMethod
    public void navigateToTracking() {
        navigateToNativeTab(2); // Tab 2 abre TrackActivity (seguimiento diario)
    }

    @ReactMethod
    public void closeReactNative() {
        Activity currentActivity = getCurrentActivity();
        if (currentActivity != null) {
            Log.d(TAG, "Cerrando React Native");
            currentActivity.finish();
        }
    }
} 