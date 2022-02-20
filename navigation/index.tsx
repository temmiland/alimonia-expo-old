/**
 * If you are not familiar with React Navigation, refer to the "Fundamentals" guide:
 * https://reactnavigation.org/docs/getting-started
 *
 */
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as React from 'react';
import { ColorSchemeName, Platform, Pressable, Text, TouchableOpacity } from 'react-native';

import Colors from '../constants/Colors';
import useColorScheme from '../hooks/useColorScheme';
import { RootStackParamList, RootTabParamList, RootTabScreenProps, RootStackScreenProps } from '../types';
import LinkingConfiguration from './LinkingConfiguration';
import AddRecipeScreen from '../screens/AddRecipeScreen';
import NotFoundScreen from '../screens/NotFoundScreen';
import RecipesScreen from '../screens/RecipesScreen';
import ShoppingListScreen from '../screens/ShoppingListScreen';
import { Book, ShoppingBag } from 'react-native-feather';
import i18n from '../i18n';

export default function Navigation({ colorScheme }: { colorScheme: ColorSchemeName }) {
	return (
		<NavigationContainer
			linking={LinkingConfiguration}
			theme={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
			<RootNavigator />
		</NavigationContainer>
	);
}

/**
 * A root stack navigator is often used for displaying modals on top of all other content.
 * https://reactnavigation.org/docs/modal
 */
const Stack = createNativeStackNavigator<RootStackParamList>();

function RootNavigator() {
	return (
		<Stack.Navigator>
			<Stack.Screen name="Root" component={BottomTabNavigator} options={{ headerShown: false }} />
			<Stack.Screen name="NotFound" component={NotFoundScreen} options={{ title: 'Oops!', headerShown: false }} />
			<Stack.Group screenOptions={{ presentation: 'modal' }}>
				<Stack.Screen name="AddRecipe" component={AddRecipeScreen} options={({ navigation }: RootStackScreenProps<'AddRecipe'>) => ({
					headerShown: false
				})} />
			</Stack.Group>
		</Stack.Navigator>
	);
}

/**
 * A bottom tab navigator displays tab buttons on the bottom of the display to switch screens.
 * https://reactnavigation.org/docs/bottom-tab-navigator
 */
const BottomTab = createBottomTabNavigator<RootTabParamList>();

function BottomTabNavigator() {
	const colorScheme = useColorScheme();

	return (
		<BottomTab.Navigator
			initialRouteName="Recipes"
			screenOptions={{
				tabBarActiveTintColor: Colors[colorScheme].tint,
				tabBarLabelStyle: {
					fontFamily: 'BreeSerif_400Regular'
				}
			}}
		>
			<BottomTab.Screen
				name="Recipes"
				component={RecipesScreen}
				options={({ navigation }: RootTabScreenProps<'Recipes'>) => ({
					title: i18n.t('titles.recipes'),
					tabBarIcon: ({ color }) => <Book color={color} />,
					headerShown: false
				})}
			/>
			<BottomTab.Screen
				name="ShoppingList"
				component={ShoppingListScreen}
				options={({ navigation }: RootTabScreenProps<'ShoppingList'>) => ({
					title: i18n.t('titles.shoppingList'),
					tabBarIcon: ({ color }) => <ShoppingBag color={color} />,
					headerShown: false
				})}
			/>
		</BottomTab.Navigator>
	);
}
