package com.kollectivemobile.euki;

import android.app.Activity;
import android.app.Application;
import android.content.Context;
import android.os.Bundle;
import android.util.Log;
import java.net.InetSocketAddress;
import java.net.Socket;

import com.facebook.react.ReactInstanceManager;
import com.facebook.react.ReactNativeHost;
import com.facebook.react.ReactPackage;
import com.facebook.soloader.SoLoader;
import com.facebook.react.ReactApplication;
import com.facebook.react.shell.MainReactPackage;  // <--- Asegúrate de agregar esta línea
import com.kollectivemobile.euki.components.AppComponent;
import com.kollectivemobile.euki.components.DaggerAppComponent;
import com.kollectivemobile.euki.modules.AppModule;
import com.kollectivemobile.euki.ui.common.BaseActivity;

import com.reactnativecommunity.asyncstorage.AsyncStoragePackage;
import com.babisoft.ReactNativeLocalization.ReactNativeLocalizationPackage;
import com.swmansion.rnscreens.RNScreensPackage;
import com.th3rdwave.safeareacontext.SafeAreaContextPackage;
import com.zoontek.rnlocalize.RNLocalizePackage;
import com.rnfs.RNFSPackage;
import com.horcrux.svg.SvgPackage;
import org.pgsqlite.SQLitePluginPackage;
import com.reactnativecommunity.webview.RNCWebViewPackage;
import com.kollectivemobile.euki.ui.rn.EukiNavigationPackage;







import java.util.Arrays;
import java.util.List;

public class App extends Application implements ReactApplication {
    private static Context sContext;
    private AppComponent mAppComponent;
    private Boolean wasBackground = false;

    // React Native Host para inicializar React Native
    private final ReactNativeHost mReactNativeHost = new ReactNativeHost(this) {
        @Override
        public boolean getUseDeveloperSupport() {
            return BuildConfig.DEBUG;  // Sigue usando el modo de desarrollo cuando esté disponible
        }

        @Override
        protected List<ReactPackage> getPackages() {
            return Arrays.<ReactPackage>asList(
                new MainReactPackage(),
                new AsyncStoragePackage(),
                new ReactNativeLocalizationPackage(),
                new RNScreensPackage(),
                new SafeAreaContextPackage(),
                new RNLocalizePackage(),
                new RNFSPackage(),
                new SvgPackage(),
                new SQLitePluginPackage(),
                new EukiNavigationPackage(),
                new RNCWebViewPackage()
            );
        }

        @Override
        protected String getJSMainModuleName() {
            return "index";  // Nombre del archivo JS principal
        }

        @Override
        protected String getJSBundleFile() {
            // Si está en modo debug, verifica si el servidor de Metro está activo
            if (BuildConfig.DEBUG && isMetroRunning()) {
                return null;  // Usa el servidor Metro si está disponible
            } else {
                // Si Metro no está activo o está en producción, usa el bundle local
                return "assets://index.android.bundle";
            }
        }

        // Método para verificar si el servidor Metro está corriendo
        private boolean isMetroRunning() {
            try {
                Socket socket = new Socket();
                socket.connect(new InetSocketAddress("localhost", 8081), 2000);  // 2000 ms timeout
                socket.close();
                return true;  // Metro está activo
            } catch (Exception e) {
                return false;  // Metro no está activo
            }
        }
    };

    // Getter para React Native Host
    public ReactNativeHost getReactNativeHost() {
        return mReactNativeHost;
    }

    @Override
    public void onCreate() {
        super.onCreate();
        sContext = this;

        // Inicializa React Native
        SoLoader.init(this, /* native exopackage */ false);

        // Inicializa Dagger
        mAppComponent = DaggerAppComponent.builder()
                .appModule(new AppModule(this))
                .build();

        // Registra ActivityLifecycleCallbacks
        registerActivityLifecycleCallbacks(mActivityLifecycleCallbacks);
    }

    public Boolean getWasBackground() {
        if (wasBackground) {
            wasBackground = false;
            return true;
        }
        return false;
    }

    public static Context getContext() {
        return sContext;
    }

    public AppComponent getAppComponent() {
        return mAppComponent;
    }

    // Manejo del ciclo de vida de las actividades
    private final ActivityLifecycleCallbacks mActivityLifecycleCallbacks = new ActivityLifecycleCallbacks() {
        private int numStarted = 0;

        @Override
        public void onActivityCreated(Activity activity, Bundle bundle) {}

        @Override
        public void onActivityStarted(Activity activity) {
            if (numStarted == 0) {
                Log.d("App To Foreground", "La app ha pasado al primer plano.");
            }
            numStarted++;
        }

        @Override
        public void onActivityResumed(Activity activity) {
            if (activity instanceof BaseActivity) {
                BaseActivity baseActivity = (BaseActivity) activity;
                if (baseActivity.getAppSettingsManager().getPinCode() != null) {
                    activity.getWindow().getDecorView().findViewById(android.R.id.content).setAlpha(1);
                }
            }
        }

        @Override
        public void onActivityPaused(Activity activity) {
            if (activity instanceof BaseActivity) {
                BaseActivity baseActivity = (BaseActivity) activity;
                if (baseActivity.getAppSettingsManager().getPinCode() != null) {
                    activity.getWindow().getDecorView().findViewById(android.R.id.content).setAlpha(0);
                }
            }
        }

        @Override
        public void onActivityStopped(Activity activity) {
            numStarted--;
            if (numStarted == 0) {
                wasBackground = true;
                Log.d("App To Background", "La app ha pasado al segundo plano.");
            }
        }

        @Override
        public void onActivitySaveInstanceState(Activity activity, Bundle bundle) {}

        @Override
        public void onActivityDestroyed(Activity activity) {}
    };
}