package com.kollectivemobile.euki.ui.rn;

import android.graphics.Color;
import android.os.Bundle;
import android.util.Log;
import android.widget.FrameLayout;
import android.view.ViewGroup.LayoutParams;
import android.view.View;

import com.facebook.react.ReactActivity;
import com.facebook.react.ReactInstanceManager;
import com.facebook.react.ReactRootView;
import com.facebook.react.modules.core.DefaultHardwareBackBtnHandler;
import com.kollectivemobile.euki.App;
import com.kollectivemobile.euki.manager.AppSettingsManager;
import com.kollectivemobile.euki.manager.CycleManager;
import com.kollectivemobile.euki.model.CycleDayItem;
import com.kollectivemobile.euki.model.CyclePeriodData;
import com.kollectivemobile.euki.networking.EukiCallback;
import com.kollectivemobile.euki.networking.ServerError;
import com.kollectivemobile.euki.ui.pin.CheckPinActivity;

import android.view.Window;
import android.view.WindowManager;

import java.util.Date;
import java.util.List;
import java.util.Calendar;
import java.util.concurrent.Executors;

import javax.inject.Inject;

import com.kollectivemobile.euki.ui.common.views.NavBar;
import android.content.Intent;
import com.kollectivemobile.euki.R;
import com.kollectivemobile.euki.ui.main.MainActivity;
import com.kollectivemobile.euki.ui.common.views.NavBarListener;

public class ReactNativeActivity extends ReactActivity implements DefaultHardwareBackBtnHandler {

    private ReactInstanceManager mReactInstanceManager;
    private ReactRootView mReactRootView;
    private static final String TAG = "ReactNativeActivity";

    @Inject
    AppSettingsManager appSettingsManager;

    @Inject
    CycleManager mCycleManager;

    private NavBar nbMain;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_react_native);

        Window window = this.getWindow();
        window.clearFlags(WindowManager.LayoutParams.FLAG_FULLSCREEN);
        window.addFlags(WindowManager.LayoutParams.FLAG_DRAWS_SYSTEM_BAR_BACKGROUNDS);
        window.setStatusBarColor(Color.TRANSPARENT);

        ((App) getApplication()).getAppComponent().inject(this);
        setupBottomNavigation();
        initializeReactNative(savedInstanceState);
    }

    private void setupBottomNavigation() {
        nbMain = findViewById(R.id.bottom_nav_bar);
        nbMain.setVisibility(View.GONE);
        nbMain.setListener(new NavBarListener() {
            @Override
            public Boolean onTabSelected(int position) {
                if (position != 3) {
                    Intent intent = new Intent(ReactNativeActivity.this, MainActivity.class);
                    intent.putExtra("selected_position", position);
                    startActivity(intent);
                    finish();
                }
                return true;
            }
        });
        nbMain.setCurrentItem(3);
    }

    private void initializeReactNative(Bundle savedInstanceState) {
        mReactInstanceManager = ((App) getApplication()).getReactNativeHost().getReactInstanceManager();

        if (mReactInstanceManager != null) {
            if (appSettingsManager != null && mCycleManager != null) {
                Executors.newSingleThreadExecutor().execute(() -> {
                    final long latestBleedingTrackingDate = appSettingsManager.latestBleedingTracking().getTime();
                    long latestBleedingTracking = truncateToDay(latestBleedingTrackingDate);

                    Bundle initialProps = new Bundle();

                    mCycleManager.requestCycleItems(new EukiCallback<List<CycleDayItem>>() {
                        @Override
                        public void onSuccess(List<CycleDayItem> cycleDayItems) {

                            long currentCycleFirstDay = Long.MAX_VALUE;
                            Log.d(TAG, "Test25---->lasttracking: " + latestBleedingTrackingDate);

                            for (CycleDayItem item : cycleDayItems) {
                                if (item.getDate() != null && item.getCalendarItem() != null) {
                                    Log.d(TAG, "Test25---->cycleDay " + item.getDayCycle());
                                    Log.d(TAG, "Test25---->included " + item.getCalendarItem().getIncludeCycleSummary());

                                    long itemDateOnly = truncateToDay(item.getDate().getTime());

                                    if (item.getCalendarItem().getIncludeCycleSummary() &&
                                        item.getDayCycle() == 1 &&
                                        itemDateOnly <= latestBleedingTracking) {
                                        Log.d(TAG, "Test25---->Date: " + item.getDate());
                                        currentCycleFirstDay = item.getCalendarItem().getDate().getTime();
                                    }
                                }
                            }

                            if (currentCycleFirstDay == Long.MAX_VALUE) {
                                currentCycleFirstDay = 0;
                            }

                            initialProps.putLong("latestBleedingTracking", currentCycleFirstDay);

                            mCycleManager.requestCyclePeriodData(new EukiCallback<CyclePeriodData>() {
                                @Override
                                public void onSuccess(CyclePeriodData cyclePeriodData) {
                                    Integer currentDayCycle = cyclePeriodData.getCurrentDayCycle();

                                    runOnUiThread(() -> {
                                        mReactRootView = new ReactRootView(ReactNativeActivity.this);
                                        mReactRootView.startReactApplication(
                                                mReactInstanceManager,
                                                "Euki",
                                                initialProps
                                        );

                                        FrameLayout container = findViewById(R.id.react_native_container);
                                        container.addView(mReactRootView, new LayoutParams(
                                                LayoutParams.MATCH_PARENT, 
                                                LayoutParams.MATCH_PARENT));
                                    });
                                }

                                @Override
                                public void onError(ServerError serverError) {
                                    runOnUiThread(() -> {
                                        mReactRootView = new ReactRootView(ReactNativeActivity.this);
                                        mReactRootView.startReactApplication(
                                                mReactInstanceManager,
                                                "Euki",
                                                initialProps
                                        );

                                        FrameLayout container = findViewById(R.id.react_native_container);
                                        container.addView(mReactRootView, new LayoutParams(
                                                LayoutParams.MATCH_PARENT, 
                                                LayoutParams.MATCH_PARENT));
                                    });
                                }
                            });
                        }

                        @Override
                        public void onError(ServerError serverError) {
                            Log.e(TAG, "Error obteniendo CycleDayItems: " + serverError.getMessage());
                        }
                    });
                });
            } else {
                Log.e(TAG, "AppSettingsManager o CycleManager no está disponible en este momento.");
            }
        } else {
            Log.e(TAG, "onCreate: ReactInstanceManager es null");
        }
    }

    @Override
    protected void onResume() {
        super.onResume();

        if (((App) getApplication()).getWasBackground() && appSettingsManager.getPinCode() != null) {
            startActivity(CheckPinActivity.makeIntent(this, false));
        }
    }

    private long truncateToDay(long timeInMillis) {
        Calendar calendar = Calendar.getInstance();
        calendar.setTimeInMillis(timeInMillis);
        calendar.set(Calendar.HOUR_OF_DAY, 0);
        calendar.set(Calendar.MINUTE, 0);
        calendar.set(Calendar.SECOND, 0);
        calendar.set(Calendar.MILLISECOND, 0);
        return calendar.getTimeInMillis();
    }
}
