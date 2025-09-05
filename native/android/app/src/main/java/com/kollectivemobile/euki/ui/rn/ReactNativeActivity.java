package com.kollectivemobile.euki.ui.rn;

import android.graphics.Color;
import android.content.Intent;
import android.os.Bundle;
import android.util.Log;
import com.kollectivemobile.euki.manager.CycleManager;
import android.widget.FrameLayout;
import android.view.ViewGroup.LayoutParams;

import com.facebook.react.ReactActivity;
import com.facebook.react.ReactInstanceManager;
import com.facebook.react.ReactRootView;
import com.facebook.react.modules.core.DefaultHardwareBackBtnHandler;
import com.kollectivemobile.euki.App;
// Imports de NavBar removidos - solo puentes de navegación
import com.kollectivemobile.euki.ui.main.MainActivity;
import com.kollectivemobile.euki.R;
import android.view.Window;
import android.view.WindowManager;

public class ReactNativeActivity extends ReactActivity implements DefaultHardwareBackBtnHandler {

    private ReactInstanceManager mReactInstanceManager;
    private ReactRootView mReactRootView;
    // NavBar removida completamente - solo puentes de navegación
    private static final String TAG = "ReactNativeActivity";

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        System.out.println("=== REACT NATIVE ACTIVITY: onCreate iniciado ===");

        Window window = this.getWindow();
        window.clearFlags(WindowManager.LayoutParams.FLAG_FULLSCREEN);
        window.addFlags(WindowManager.LayoutParams.FLAG_DRAWS_SYSTEM_BAR_BACKGROUNDS);
        window.setStatusBarColor(Color.TRANSPARENT);

        Log.d(TAG, "onCreate: Iniciando la actividad de React Native");

        setContentView(R.layout.activity_react_native);
        // NO MÁS NAVBAR NATIVA - SOLO PUENTES DE NAVEGACIÓN

        mReactInstanceManager = ((App) getApplication()).getReactNativeHost().getReactInstanceManager();

        if (mReactInstanceManager != null) {
            Log.d(TAG, "onCreate: ReactInstanceManager inicializado correctamente");

            mReactRootView = new ReactRootView(this);
            
            // Obtener el timestamp del último periodo
            App app = (App) getApplication();
            CycleManager cycleManager = app.getAppComponent().getCycleManager();
            
            System.out.println("=== REACT NATIVE ACTIVITY: Obteniendo timestamp del último periodo ===");
            
            cycleManager.getLastPeriodTimestamp(new com.kollectivemobile.euki.networking.EukiCallback<Long>() {
                @Override
                public void onSuccess(Long timestamp) {
                    System.out.println("=== REACT NATIVE ACTIVITY: Timestamp obtenido: " + timestamp + " ===");
                    
                    // Crear bundle con las props
                    Bundle initialProps = new Bundle();
                    if (timestamp != null) {
                        initialProps.putLong("latestBleedingTracking", timestamp);
                        System.out.println("=== REACT NATIVE ACTIVITY: Enviando prop latestBleedingTracking: " + timestamp + " ===");
                    } else {
                        initialProps.putLong("latestBleedingTracking", 0);
                        System.out.println("=== REACT NATIVE ACTIVITY: No hay timestamp, enviando 0 ===");
                    }
                    
                    mReactRootView.startReactApplication(
                        mReactInstanceManager,
                        "Euki",  
                        initialProps
                    );
                }

                @Override
                public void onError(com.kollectivemobile.euki.networking.ServerError serverError) {
                    System.out.println("=== REACT NATIVE ACTIVITY: Error al obtener timestamp: " + serverError.getMessage() + " ===");
                    
                    // En caso de error, enviar 0
                    Bundle initialProps = new Bundle();
                    initialProps.putLong("latestBleedingTracking", 0);
                    
                    mReactRootView.startReactApplication(
                        mReactInstanceManager,
                        "Euki",  
                        initialProps
                    );
                }
            });

            FrameLayout reactContainer = findViewById(R.id.react_native_container);
            reactContainer.addView(mReactRootView);
        } else {
            Log.e(TAG, "onCreate: ReactInstanceManager es null");
        }
    }



    @Override
    public void invokeDefaultOnBackPressed() {
        Log.d(TAG, "invokeDefaultOnBackPressed: Se presionó el botón de retroceso");
        super.onBackPressed();
    }

    @Override
    public void onBackPressed() {
        System.out.println("=== [NATIVE_FLOW] REACT NATIVE ACTIVITY: onBackPressed -> MainActivity(selected_tab=3) ===");
        Log.d(TAG, "onBackPressed: Navegando a MainActivity con tab 3 (info)");
        
        // Navegar a MainActivity con la tab 3 (info) para mantener consistencia
        Intent intent = new Intent(ReactNativeActivity.this, MainActivity.class);
        intent.putExtra("selected_tab", 3);
        intent.addFlags(Intent.FLAG_ACTIVITY_REORDER_TO_FRONT);
        startActivity(intent);
        // Transición súper natural como regreso de tab
        overridePendingTransition(android.R.anim.fade_in, android.R.anim.fade_out);
        finish();
    }

    @Override
    protected void onResume() {
        super.onResume();
        Log.d(TAG, "onResume: La actividad ha sido resumida");
        if (mReactInstanceManager != null) {
            Log.d(TAG, "onResume: ReactInstanceManager onHostResume");
            mReactInstanceManager.onHostResume(this, this);
        }
        // Lógica para mostrar el PIN al volver del background
        Boolean wasInBackground = ((App)getApplication()).getWasBackground();
        com.kollectivemobile.euki.manager.AppSettingsManager appSettingsManager = ((App)getApplication()).getAppComponent().getAppSettingsManager();
        if (wasInBackground && appSettingsManager.getPinCode() != null) {
            startActivity(com.kollectivemobile.euki.ui.pin.CheckPinActivity.makeIntent(this, false));
        }
    }

    @Override
    protected void onPause() {
        super.onPause();
        Log.d(TAG, "onPause: La actividad ha sido pausada");
        if (mReactInstanceManager != null) {
            Log.d(TAG, "onPause: ReactInstanceManager onHostPause");
            mReactInstanceManager.onHostPause(this);
        }
    }

    // NAVBAR NATIVA REMOVIDA COMPLETAMENTE
    // Usamos solo puentes de navegación desde React Native hacia Android nativo

    @Override
    protected void onDestroy() {
        super.onDestroy();
        Log.d(TAG, "onDestroy: La actividad ha sido destruida");
        if (mReactInstanceManager != null) {
            Log.d(TAG, "onDestroy: ReactInstanceManager onHostDestroy");
            mReactInstanceManager.onHostDestroy(this);
        }
    }
}
