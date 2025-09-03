import React, { useContext } from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  NativeModules,
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { IconPaths } from '@/constants/iconPaths';
import Svg, { Path } from 'react-native-svg';
import { LocalizationContext } from '@/components/ui/Translations';

const { EukiNavigationBridge } = NativeModules;

interface TabItem {
  id: string;
  icon: string;
  label: string;
  route?: string;
  nativeTab?: number;
  onPress?: () => void;
  isActive?: boolean;
}

interface CustomTabBarProps {
  activeTab: string;
}

const CustomTabBar: React.FC<CustomTabBarProps> = ({ activeTab }) => {
  const navigation = useNavigation();
  const { translations } = useContext(LocalizationContext);
  
  // console.log('🎯 [CustomTabBar] Rendering with activeTab:', activeTab);
  // console.log('🎯 [CustomTabBar] EukiNavigationBridge available:', !!EukiNavigationBridge);

  const tabs: TabItem[] = [
    {
      id: 'cycle',
      icon: 'cycle.png',
      label: translations.nav_cycle,
      nativeTab: 0,
      onPress: () => EukiNavigationBridge?.navigateToCycle(),
    },
    {
      id: 'calendar',
      icon: 'calendar.png',
      label: translations.nav_calendar,
      nativeTab: 1,
      onPress: () => EukiNavigationBridge?.navigateToCalendar(),
    },
    {
      id: 'tracking',
      icon: 'track.png',
      label: translations.nav_track,
      nativeTab: 2,
      onPress: () => EukiNavigationBridge?.navigateToTracking(),
    },
    {
      id: 'info',
      icon: 'infox.png',
      label: translations.nav_info,
      // Esta es la tab actual de React Native - no navega
    },
    {
      id: 'privacy',
      icon: 'privacy.png',
      label: translations.nav_privacy,
      nativeTab: 4,
      onPress: () => EukiNavigationBridge?.navigateToSettings(),
    },
  ];

  // console.log('🔧 [CustomTabBar] Tabs configuration:', tabs.map(t => ({ 
  //   id: t.id, 
  //   label: t.label, 
  //   hasOnPress: !!t.onPress, 
  //   route: t.route, 
  //   nativeTab: t.nativeTab 
  // })));

  const handleTabPress = (tab: TabItem) => {
    console.log('�� [CustomTabBar] Tab pressed:', tab.id, tab.label);
    
    if (tab.onPress) {
      console.log('🌉 [CustomTabBar] Navigating to native tab:', tab.nativeTab);
      console.log('🌉 [CustomTabBar] EukiNavigationBridge available:', !!EukiNavigationBridge);
      
      try {
        tab.onPress();
        console.log('✅ [CustomTabBar] Native navigation called successfully');
      } catch (error) {
        console.error('❌ [CustomTabBar] Error calling native navigation:', error);
      }
    } else if (tab.route) {
      console.log('📱 [CustomTabBar] Navigating within React Native to:', tab.route);
      try {
        (navigation.navigate as any)(tab.route);
        console.log('✅ [CustomTabBar] React Native navigation called successfully');
      } catch (error) {
        console.error('❌ [CustomTabBar] Error navigating in RN:', error);
      }
    } else {
      console.log('ℹ️ [CustomTabBar] Current tab - no navigation needed');
    }
  };

  const renderTabItem = (tab: TabItem, index: number) => {
    const isActive = activeTab === tab.id;
    const isCenter = index === 2;
    
    console.log(`�� [CustomTabBar] Tab ${tab.id}: activeTab=${activeTab}, isActive=${isActive}`);

    if (isCenter) {
      return (
        <TouchableOpacity
          key={tab.id}
          style={styles.centerTabContainer}
          onPress={() => handleTabPress(tab)}
        >
          <View style={{ position: 'relative', width: '100%', height: '100%' }}>
            <Image
              source={require('@/assets/images/track.png')}
              style={{ width: 36, height: 36, position: 'absolute', top: -8, alignSelf: 'center' }}
              resizeMode="contain"
            />
            <Text style={[styles.tabLabel, isActive && styles.activeTabLabel, { position: 'absolute', bottom: -6.8, alignSelf: 'center', paddingRight:1 }]}>
              {tab.label}
            </Text>
          </View>
        </TouchableOpacity>
      );
    }

    if (tab.id === 'info') {
      return (
        <TouchableOpacity
          key={tab.id}
          style={styles.tabItem}
          onPress={() => handleTabPress(tab)}
        >
          <View style={{ position: 'relative', width: '100%', height: '100%' }}>
            <Image
              source={require('@/assets/images/info.png')}
              style={{ width: 72, height: 72, position: 'absolute', top: -23, alignSelf: 'center' }}
              resizeMode="contain"
            />
            <Text style={[styles.tabLabel, isActive && styles.activeTabLabel, { position: 'absolute', bottom: 9.2, alignSelf: 'center', paddingRight: 1 }]}>
              {tab.label}
            </Text>
          </View>
        </TouchableOpacity>
      );
    }

    return (
      <TouchableOpacity
        key={tab.id}
        style={styles.tabItem}
        onPress={() => handleTabPress(tab)}
      >
        <View style={{ position: 'relative', width: '100%', height: '100%' }}>
          {tab.icon === 'cycle.png' ? (
            <Image
              source={require('@/assets/images/cycle.png')}
              style={{ width: 20, height: 20, position: 'absolute', top: 3, alignSelf: 'center' }}
              resizeMode="contain"
            />
          ) : tab.icon === 'calendar.png' ? (
            <Image
              source={require('@/assets/images/calendar.png')}
              style={{ width: 18, height: 18, position: 'absolute', top: 4, alignSelf: 'center' }}
              resizeMode="contain"
            />
          ) : tab.icon === 'track.png' ? (
            <Image
              source={require('@/assets/images/track.png')}
              style={[styles.tabIcon, isActive && styles.activeTabIcon, { position: 'absolute', top: 12, alignSelf: 'center' }]}
              resizeMode="contain"
            />
          ) : tab.icon === 'privacy.png' ? (
            <Image
              source={require('@/assets/images/privacy.png')}
              style={{ width: 24, height: 24, position: 'absolute', top: 1, alignSelf: 'center' }}
              resizeMode="contain"
            />
          ) : (
            <Svg width={24} height={24} viewBox="0 0 24 24" style={{ position: 'absolute', top: 12, alignSelf: 'center' }}>
              <Path
                d={tab.icon}
                fill={isActive ? "#000000" : "#000000"}
              />
            </Svg>
          )}
          <Text style={[
            styles.tabLabel, 
            isActive && styles.activeTabLabel, 
            tab.id === 'cycle' ? { position: 'absolute', bottom: 9.2, alignSelf: 'center', paddingRight:1 } :
            tab.id === 'calendar' ? { position: 'absolute', bottom: 9.2, alignSelf: 'center', paddingRight:1 } :
            tab.id === 'privacy' ? { position: 'absolute', bottom: 9.2, alignSelf: 'center', paddingRight:1 } : 
            { position: 'absolute', bottom: 5, alignSelf: 'center' }
          ]}>
            {tab.label}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.topBorder} />
      <View style={styles.tabBar}>
        {tabs.map((tab, index) => renderTabItem(tab, index))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 75, 
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'transparent',
  },
  topBorder: {
    height: 1,
    backgroundColor: 'black',
    marginTop: 7, // tab_bar_padding: 7dp
  },
  tabBar: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#fbfbfb',
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingVertical: 8,
  },
  tabContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabIcon: {
    width: 24, 
    height: 24,
  },
  activeTabIcon: {
    // El icono activo mantiene el mismo tamaño
  },
  separator: {
    width: '100%',
    height: 4, // 4dp como en el layout nativo
    backgroundColor: 'transparent',
    marginTop: 3, // 3dp como en el layout nativo
  },
  activeSeparator: {
    backgroundColor: 'transparent', // En el nativo no cambia
  },
  tabLabel: {
    fontSize: 10, // NavTextNormal: 10sp
    color: '#000000', // NavTextNormal: @android:color/black
    textAlign: 'center',
    fontWeight: 'normal', // NavTextNormal: normal
    marginTop: 3, // 3dp como en el layout nativo
  },
  activeTabLabel: {
    color: '#000000', // NavTextSelected: @android:color/black (mismo color)
    fontWeight: 'normal', // NavTextSelected: normal
  },
  centerTabContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 25, // Para que sobresalga de la barra
  },
});

export default CustomTabBar;