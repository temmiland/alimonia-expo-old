import { FontAwesome } from '@expo/vector-icons';
import * as Font from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from 'react';
import {
	Lato_100Thin,
	Lato_100Thin_Italic,
	Lato_300Light,
	Lato_300Light_Italic,
	Lato_400Regular,
	Lato_400Regular_Italic,
	Lato_700Bold,
	Lato_700Bold_Italic,
	Lato_900Black,
	Lato_900Black_Italic,
  } from '@expo-google-fonts/lato';
import {
	BreeSerif_400Regular
} from '@expo-google-fonts/bree-serif';

export default function useCachedResources() {
	const [isLoadingComplete, setLoadingComplete] = useState(false);

	// Load any resources or data that we need prior to rendering the app
	useEffect(() => {
		async function loadResourcesAndDataAsync() {
			try {
				SplashScreen.preventAutoHideAsync();

				// Load fonts
				await Font.loadAsync({
					...FontAwesome.font,
					Lato_100Thin,
					Lato_100Thin_Italic,
					Lato_300Light,
					Lato_300Light_Italic,
					Lato_400Regular,
					Lato_400Regular_Italic,
					Lato_700Bold,
					Lato_700Bold_Italic,
					Lato_900Black,
					Lato_900Black_Italic,
					BreeSerif_400Regular
				});
			} catch (e) {
				// We might want to provide this error information to an error reporting service
				console.warn(e);
			} finally {
				setLoadingComplete(true);
				SplashScreen.hideAsync();
			}
		}

		loadResourcesAndDataAsync();
	}, []);

	return isLoadingComplete;
}
