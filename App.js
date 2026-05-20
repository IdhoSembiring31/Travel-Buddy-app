import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from '@expo/vector-icons/Ionicons';
import { View, Text, ScrollView, TouchableOpacity,TextInput } from 'react-native';
// ======= Create Navigators =======
const Stack = createNativeStackNavigator();  // Stack Navigator untuk linear flow
const Tab = createBottomTabNavigator();       // Tab Navigator untuk bottom tabs

// ======= Screen Components (Temporary — sementara pakai placeholder) =======
const destinations = [
  { id: 1, name: 'Bali', description: 'Pulau dewata dengan pantai eksotis', rating: 4.8 },
  { id: 2, name: 'Jakarta', description: 'Ibu kota dengan kehidupan malam seru', rating: 3.9 },
  { id: 3, name: 'Yogyakarta', description: 'Kota budaya dengan sejarah panjang', rating: 4.7 },
];

function HomeScreen({ navigation }) {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#fff' }}>
      <View style={{ padding: 16 }}>
        <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 20, color: '#333' }}>
          Popular Destinations
        </Text>
        {destinations.map((dest) => (
          <TouchableOpacity
            key={dest.id}
            onPress={() => navigation.navigate('Detail', { destination: dest })}  // ← Navigate + pass data
            style={{
              backgroundColor: '#f5f5f5',
              padding: 12,
              marginBottom: 10,
              borderRadius: 8,
              borderLeftWidth: 4,
              borderLeftColor: '#00b894',
            }}
          >
            <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#333' }}>
              {dest.name}
            </Text>
            <Text style={{ fontSize: 12, color: '#666', marginTop: 4 }}>
              {dest.description}
            </Text>
            <Text style={{ fontSize: 12, color: '#00b894', marginTop: 4, fontWeight: '600' }}>
              ⭐ {dest.rating}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

function DetailScreen({ route }) {
  const { destination } = route.params;  // Extract dari params

  return (
    <View style={{ flex: 1, backgroundColor: '#fff', padding: 16 }}>
      <Text style={{ fontSize: 28, fontWeight: 'bold', color: '#00b894', marginBottom: 16 }}>
        📍 {destination.name}
      </Text>
      <View style={{ backgroundColor: '#f5f5f5', padding: 16, borderRadius: 8, marginBottom: 16 }}>
        <Text style={{ fontSize: 14, color: '#333', lineHeight: 20 }}>
          {destination.description}
        </Text>
      </View>
      <View style={{ backgroundColor: '#fff9e6', padding: 12, borderRadius: 8 }}>
        <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#f39c12' }}>
          Rating: {destination.rating} ⭐
        </Text>
      </View>
    </View>
  );
}
function SearchScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = React.useState('');

  const handleSearch = () => {
    if (searchQuery.trim()) {
      // Navigate ke results screen (dalam Stack)
      navigation.navigate('SearchTab', {
        screen: 'SearchResults',
        params: { query: searchQuery }
      });
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#fff', padding: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 20 }}>🔍 Search</Text>
      <TextInput
        placeholder="Search destination..."
        value={searchQuery}
        onChangeText={setSearchQuery}
        style={{
          borderWidth: 1,
          borderColor: '#ddd',
          padding: 10,
          borderRadius: 8,
          marginBottom: 12,
          fontSize: 14,
        }}
      />
      <TouchableOpacity
        onPress={handleSearch}
        style={{
          backgroundColor: '#00b894',
          padding: 12,
          borderRadius: 8,
          alignItems: 'center',
        }}
      >
        <Text style={{ color: '#fff', fontWeight: 'bold' }}>Search</Text>
      </TouchableOpacity>
    </View>
  );
}
  

function FavoritesScreen() {
  const favorites = [
    { id: 1, name: 'Bali' },
    { id: 3, name: 'Yogyakarta' },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: '#fff', padding: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 20 }}>❤️ My Favorites</Text>
      {favorites.length === 0 ? (
        <Text style={{ color: '#999' }}>No favorites yet</Text>
      ) : (
        <View>
          {favorites.map((fav) => (
            <View
              key={fav.id}
              style={{
                backgroundColor: '#ffe8e8',
                padding: 12,
                marginBottom: 10,
                borderRadius: 8,
              }}
            >
              <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#d32f2f' }}>
                ❤️ {fav.name}
              </Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}
  

// ======= Home Stack Navigator =======
// HomeTab punya own stack: HomeScreen → DetailScreen
function HomeStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#00b894' },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: '🏠 Home' }}
      />
      <Stack.Screen
        name="Detail"
        component={DetailScreen}
        options={{ title: '📍 Destination Detail' }}
      />
    </Stack.Navigator>
  );
}

// ======= Tab Navigator (Bottom Tabs) =======
function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,  // Biar stack navigator handle header
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === 'HomeTab') iconName = 'home';
          if (route.name === 'SearchTab') iconName = 'search';
          if (route.name === 'FavoritesTab') iconName = 'heart';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#00b894',
        tabBarInactiveTintColor: '#999',
        tabBarStyle: { backgroundColor: '#f5f5f5', paddingBottom: 5 },
      })}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeStackNavigator}
        options={{ title: 'Home' }}
      />
      <Tab.Screen
        name="SearchTab"
        component={SearchScreen}
        options={{ title: 'Search' }}
      />
      <Tab.Screen
        name="FavoritesTab"
        component={FavoritesScreen}
        options={{ title: 'Favorites' }}
      />
    </Tab.Navigator>
  );
}


// ======= Main App Component =======
export default function App() {
  return (
    <NavigationContainer>
      <TabNavigator />
    </NavigationContainer>
  );
}
  