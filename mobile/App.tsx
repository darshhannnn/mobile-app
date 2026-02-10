import React from "react";
import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import ItemListScreen from "./src/screens/ItemListScreen";
import ItemDetailScreen from "./src/screens/ItemDetailScreen";
import CreateItemScreen from "./src/screens/CreateItemScreen";

export type RootStackParamList = {
  List: undefined;
  Detail: { id: number; title: string };
  Create: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: "#f5f5f5"
  }
};

export default function App() {
  return (
    <NavigationContainer theme={AppTheme}>
      <StatusBar style="dark" />
      <Stack.Navigator>
        <Stack.Screen
          name="List"
          component={ItemListScreen}
          options={{ title: "Tasks" }}
        />
        <Stack.Screen
          name="Detail"
          component={ItemDetailScreen}
          options={({ route }) => ({ title: route.params.title })}
        />
        <Stack.Screen
          name="Create"
          component={CreateItemScreen}
          options={{ title: "New Task" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

