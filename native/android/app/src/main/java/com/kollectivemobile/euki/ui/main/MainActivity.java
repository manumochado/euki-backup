package com.kollectivemobile.euki.ui.main;

import android.content.Context;
import android.content.DialogInterface;
import android.content.Intent;
import android.os.Bundle;
import android.os.Handler;
import android.view.Menu;
import android.view.MenuItem;

import androidx.annotation.NonNull;
import androidx.fragment.app.Fragment;
import androidx.fragment.app.FragmentManager;
import androidx.fragment.app.FragmentTransaction;

import com.kollectivemobile.euki.App;
import com.kollectivemobile.euki.EmptyFragment;
import com.kollectivemobile.euki.R;
import com.kollectivemobile.euki.databinding.ActivityMainBinding;
import com.kollectivemobile.euki.manager.AppSettingsManager;
import com.kollectivemobile.euki.manager.CalendarManager;
import com.kollectivemobile.euki.model.database.entity.CalendarItem;
import com.kollectivemobile.euki.networking.EukiCallback;
import com.kollectivemobile.euki.networking.ServerError;
import com.kollectivemobile.euki.ui.calendar.CalendarFragment;
import com.kollectivemobile.euki.ui.common.BaseActivity;
import com.kollectivemobile.euki.ui.common.Dialogs;
import com.kollectivemobile.euki.ui.common.views.NavBar;
import com.kollectivemobile.euki.ui.common.views.NavBarListener;
import com.kollectivemobile.euki.ui.cycle.CycleFragment;
import com.kollectivemobile.euki.ui.home.HomeFragment;

import com.kollectivemobile.euki.ui.privacy.PrivacyFragment;
import com.kollectivemobile.euki.ui.track.TrackActivity;
import com.kollectivemobile.euki.utils.Utils;
import com.kollectivemobile.euki.ui.rn.ReactNativeActivity;
import com.kollectivemobile.euki.ui.track.TrackFragment;

import java.util.Date;

import javax.inject.Inject;

import uk.co.samuelwall.materialtaptargetprompt.MaterialTapTargetPrompt;

public class MainActivity extends BaseActivity {
    @Inject CalendarManager mCalendarManager;
    @Inject AppSettingsManager mAppSettingsManager;

    private ActivityMainBinding binding;
    private Fragment mFragment;
    
    // Cache de fragments para navegación más rápida
    private Fragment[] mFragmentCache = new Fragment[5];
    private boolean[] mFragmentInitialized = new boolean[5];

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        binding = ActivityMainBinding.inflate(getLayoutInflater());
        setContentView(binding.getRoot());
        
        setSupportActionBar(binding.appBarMainLayout.tbToolbar);
        mShowEukiLogo = true;
        ((App)getApplication()).getAppComponent().inject(this);
        
        setUIElements();
        validateOverlays();
        
        // Pre-cargar React Native en background para mayor velocidad
        preloadReactNative();
    }
    
    void setUIElements() {
        NavBar nbMain = binding.bottomNavBar;

        nbMain.setListener(new NavBarListener() {
            @Override
            public Boolean onTabSelected(int position) {
                if (position == 3) { // Abrir ReactNativeActivity
                    System.out.println("=== [NATIVE_FLOW] MAIN ACTIVITY: Navegando a React Native (tab 3) ===");
                    Intent intent = new Intent(MainActivity.this, ReactNativeActivity.class);
                    intent.addFlags(Intent.FLAG_ACTIVITY_REORDER_TO_FRONT);
                    startActivity(intent);
                    // Transición súper natural como cambio de tab
                    overridePendingTransition(android.R.anim.fade_in, android.R.anim.fade_out);
                    return true; // Indica que manejaste el evento
                }

                changeFragment(position);
                return true;
            }
        });

        nbMain.setCurrentItem(0);
        
        // Si venimos de React Native con una tab específica, actualizar la NavBar
        Intent intent = getIntent();
        if (intent != null && intent.hasExtra("selected_tab")) {
            int selectedTab = intent.getIntExtra("selected_tab", 0);
            nbMain.setCurrentItem(selectedTab);
        }
    }

    @Override
    public boolean onCreateOptionsMenu(Menu menu) {
        return super.onCreateOptionsMenu(menu); // Ensure this is present
    }

    @Override
    public boolean onOptionsItemSelected(MenuItem item) {
        return super.onOptionsItemSelected(item); // Ensure this is present
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent); // Actualizar el intent actual
        System.out.println("=== [NATIVE_FLOW] MAIN ACTIVITY: onNewIntent llamado ===");
        
        // Verificar si venimos con una pestaña específica
        if (intent != null && intent.hasExtra("selected_tab")) {
            int selectedTab = intent.getIntExtra("selected_tab", 0);
            System.out.println("=== [NATIVE_FLOW] MAIN ACTIVITY: onNewIntent - Cargando tab seleccionada: " + selectedTab + " ===");
            
            // Navegación directa y simple
            changeFragment(selectedTab);
            
            // Actualizar NavBar visualmente
            binding.bottomNavBar.post(new Runnable() {
                @Override
                public void run() {
                    System.out.println("=== [NATIVE_FLOW] MAIN ACTIVITY: setCurrentItemVisually(" + selectedTab + ") ===");
                    binding.bottomNavBar.setCurrentItemVisually(selectedTab);
                }
            });
        } else {
            System.out.println("=== [NATIVE_FLOW] MAIN ACTIVITY: onNewIntent - No hay selected_tab extra ===");
        }
    }

    @Override
    protected void onResume() {
        super.onResume();
        validateOverlays();
    }

    /**
     * Limpia el cache de fragments para liberar memoria
     */
    private void clearFragmentCache() {
        System.out.println("=== MAIN ACTIVITY: Limpiando cache de fragments ===");
        for (int i = 0; i < mFragmentCache.length; i++) {
            mFragmentCache[i] = null;
            mFragmentInitialized[i] = false;
        }
    }
    
    @Override
    protected void onDestroy() {
        super.onDestroy();
        clearFragmentCache();
        binding = null;
    }

    void validateOverlays() {
        if (mAppSettingsManager.shouldShowTabbarTutorial()) {
            final Handler handler = new Handler();
            handler.postDelayed(new Runnable() {
                @Override
                public void run() {
                    showTabBarTutorial(0);
                }
            }, 1000);
        } else if (mAppSettingsManager.shouldShowPinUpdate()) {
            showPinCodeUpdate();
        }

        mAppSettingsManager.saveShouldShowPinUpdate(false);
    }

    void showPinCodeUpdate() {
        String currentPin = mAppSettingsManager.getPinCode();
        if (currentPin == null) {
            return;
        }

        String fakePin = currentPin.equals("1111") ? "2222" : "1111";

        String title = getString(R.string.pin_code_update_alert_title);
        String message = String.format(getString(R.string.pin_code_update_alert_message), fakePin);

        Dialogs.createSimpleDialog(this, title, message, new DialogInterface.OnClickListener() {
            @Override
            public void onClick(DialogInterface dialogInterface, int i) {

            }
        }).show();
    }

    void showTabBarTutorial(final Integer index) {
        String title = Utils.getLocalized("tabbar_tutorial_title_" + index);
        String text = Utils.getLocalized("tabbar_tutorial_content_" + index);
        showTutorial(title, text, binding.bottomNavBar.getViewAtPosition(index), new MaterialTapTargetPrompt.PromptStateChangeListener() {
            @Override
            public void onPromptStateChanged(@NonNull MaterialTapTargetPrompt prompt, int state) {
                if (state == MaterialTapTargetPrompt.STATE_FINISHED || state == MaterialTapTargetPrompt.STATE_DISMISSED) {
                    if (index < 4) {
                        showTabBarTutorial(index + 1);
                    } else {
                        if (mFragment instanceof CycleFragment) {
                            ((CycleFragment)mFragment).showTutorial();
                        }
                    }
                }
            }
        });
    }

    void changeFragment(int position){
        System.out.println("=== MAIN ACTIVITY: changeFragment - posición: " + position + " ===");
        
        // Caso especial para posición 2 (TrackActivity)
        if (position == 2) {
            System.out.println("=== MAIN ACTIVITY: Posición 2 - Abriendo TrackActivity ===");
            showDailyLog();
            return;
        }
        
        FragmentManager fm = getSupportFragmentManager();
        for(int i = 0; i < fm.getBackStackEntryCount(); ++i) {
            fm.popBackStack();
        }

        Fragment fragment = getOrCreateFragment(position);

        mFragment = fragment;
        System.out.println("=== MAIN ACTIVITY: Reemplazando fragment: " + fragment.getClass().getSimpleName() + " ===");
        
        // Usar el método heredado de BaseActivity para mayor consistencia
        replaceFragment(fragment, false);
    }
    
    /**
     * Obtiene un fragment del cache o lo crea si no existe
     */
    private Fragment getOrCreateFragment(int position) {
        // Si ya existe en cache, reutilizarlo
        if (mFragmentCache[position] != null) {
            System.out.println("=== MAIN ACTIVITY: Reutilizando fragment cacheado: posición " + position + " ===");
            return mFragmentCache[position];
        }
        
        // Crear nuevo fragment solo si no existe
        Fragment fragment = new EmptyFragment();
        
        switch (position){
            case 0:
                fragment = CycleFragment.newInstance();
                System.out.println("=== MAIN ACTIVITY: Creando CycleFragment (primera vez) ===");
                break;
            case 1:
                fragment = CalendarFragment.newInstance();
                System.out.println("=== MAIN ACTIVITY: Creando CalendarFragment (primera vez) ===");
                break;
            case 3:
                fragment = HomeFragment.newInstance();
                System.out.println("=== MAIN ACTIVITY: Creando HomeFragment (primera vez) ===");
                break;
            case 4:
                fragment = PrivacyFragment.newInstance();
                System.out.println("=== MAIN ACTIVITY: Creando PrivacyFragment (primera vez) ===");
                break;
        }
        
        // Guardar en cache para futuras navegaciones
        mFragmentCache[position] = fragment;
        mFragmentInitialized[position] = true;
        
        return fragment;
    }
    
    void showDailyLog() {
        // Actualizar la NavBar a la posición 2 antes de abrir TrackActivity
        binding.bottomNavBar.setCurrentItemVisually(2);
        
        final Date date = new Date();
        mCalendarManager.getCalendarItem(date, new EukiCallback<CalendarItem>() {
            @Override
            public void onSuccess(CalendarItem calendarItem) {
                startActivity(TrackActivity.makeIntent(MainActivity.this, date, calendarItem));
                // Transición súper natural para TrackActivity
                overridePendingTransition(android.R.anim.fade_in, android.R.anim.fade_out);
            }

            @Override
            public void onError(ServerError serverError) {
            }
        });
    }

    public void changeTabbarSelected(int index) {
        binding.bottomNavBar.setCurrentItem(index);
    }

    static public Intent makeIntent(Context context) {
        return new Intent(context, MainActivity.class);
    }
    
    /**
     * Pre-carga React Native en background para navegación más rápida
     */
    private void preloadReactNative() {
        new Thread(() -> {
            try {
                System.out.println("=== MAIN ACTIVITY: Pre-cargando React Native en background ===");
                
                // Crear un intent temporal para inicializar React Native
                Intent intent = new Intent(MainActivity.this, ReactNativeActivity.class);
                intent.addFlags(Intent.FLAG_ACTIVITY_NO_ANIMATION);
                
                // Esto inicializa el ReactInstanceManager sin mostrar la UI
                App app = (App) getApplication();
                if (app.getReactNativeHost() != null && app.getReactNativeHost().getReactInstanceManager() != null) {
                    System.out.println("=== MAIN ACTIVITY: React Native pre-cargado exitosamente ===");
                }
                
            } catch (Exception e) {
                System.out.println("=== MAIN ACTIVITY: Error pre-cargando React Native: " + e.getMessage() + " ===");
            }
        }).start();
    }
}
