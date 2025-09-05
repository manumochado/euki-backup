package com.kollectivemobile.euki.ui.common.views;

import android.content.Context;
import android.util.AttributeSet;
import android.view.View;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.graphics.Color;

public class StaticNavBar extends LinearLayout {
    private NavBarListener mListener;
    private int selectedIndex = 3; // React Native tab por defecto

    public StaticNavBar(Context context, AttributeSet attrs) {
        super(context, attrs);
        init();
    }

    private void init() {
        setOrientation(LinearLayout.HORIZONTAL);
        setBackgroundColor(Color.WHITE);
        setPadding(0, 10, 0, 10);
        
        // Crear tabs estáticos sin efectos visuales complejos
        String[] tabNames = {"Home", "Calendar", "Cycle", "Info", "Settings"};
        
        for (int i = 0; i < tabNames.length; i++) {
            TextView tab = new TextView(getContext());
            tab.setText(tabNames[i]);
            tab.setPadding(20, 15, 20, 15);
            tab.setTextSize(12);
            
            // Estilo muy simple sin cambios dinámicos
            if (i == selectedIndex) {
                tab.setTextColor(Color.BLUE);
                tab.setBackgroundColor(Color.LTGRAY);
            } else {
                tab.setTextColor(Color.GRAY);
                tab.setBackgroundColor(Color.TRANSPARENT);
            }
            
            final int position = i;
            tab.setOnClickListener(new OnClickListener() {
                @Override
                public void onClick(View v) {
                    handleTabClick(position);
                }
            });
            
            LinearLayout.LayoutParams params = new LinearLayout.LayoutParams(
                0, 
                LayoutParams.WRAP_CONTENT, 
                1.0f
            );
            addView(tab, params);
        }
    }

    private void handleTabClick(int position) {
        if (mListener != null) {
            mListener.onTabSelected(position);
        }
        // NO actualizar UI para evitar interferencias
        selectedIndex = position;
    }

    public void setListener(NavBarListener listener) {
        this.mListener = listener;
    }

    public void setCurrentItem(int position) {
        selectedIndex = position;
        // NO hacer actualizaciones visuales dinámicas
    }

    public View getViewAtPosition(int position) {
        if (position < getChildCount()) {
            return getChildAt(position);
        }
        return null;
    }
} 