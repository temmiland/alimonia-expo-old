import * as React from "react";
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import useCachedResources from './hooks/useCachedResources';
import Navigation from './navigation';
import reducer from "./store/reducer";

const store = configureStore({
	reducer,
});

export default function App() {
	const isLoadingComplete = useCachedResources();

	if (!isLoadingComplete) {
		return null;
	} else {
		return (
			<Provider store={store}>
				<SafeAreaProvider style={{ backgroundColor: "#101010" }}>
					<Navigation />
					<StatusBar />
				</SafeAreaProvider>
			</Provider>
		);
	}
}
