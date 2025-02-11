package com.kollectivemobile.euki.ui.rn;

import android.app.Activity;
import android.view.View;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.kollectivemobile.euki.R;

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
        Activity currentActivity = getCurrentActivity();
        if (currentActivity instanceof ReactNativeActivity) {
            ReactNativeActivity activity = (ReactNativeActivity) currentActivity;
            activity.runOnUiThread(() -> {
                View navBar = activity.findViewById(R.id.bottom_nav_bar);
                if (navBar != null) {
                    navBar.setVisibility(visible ? View.VISIBLE : View.GONE);
                }
            });
        }
    }
}
