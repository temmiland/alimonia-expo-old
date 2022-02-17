import * as React from "react";
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import useCachedResources from './hooks/useCachedResources';
import useColorScheme from './hooks/useColorScheme';
import Navigation from './navigation';
import { createStore, applyMiddleware, compose, Store } from "redux"
import { composeWithDevTools } from 'redux-devtools-extension/developmentOnly';
import { Provider } from 'react-redux';
import { install } from 'redux-loop';
import reducer from "./store/reducer"

const middleware: any[] = [];

const store: Store<RecipeState, RecipeAction> & {
	dispatch: DispatchType
} = createStore(
	reducer,
	composeWithDevTools(
		compose(
			applyMiddleware(
				...middleware
			),
			install()
		)
	)
)

export default function App() {
	const isLoadingComplete = useCachedResources();
	const colorScheme = useColorScheme();

	if (!isLoadingComplete) {
		return null;
	} else {
		return (
			<Provider store={store}>
				<SafeAreaProvider style={{ backgroundColor: "#101010" }}>
					<Navigation colorScheme={colorScheme} />
					<StatusBar />
				</SafeAreaProvider>
			</Provider>
		);
	}
}
