import { FontAwesome } from '@expo/vector-icons';
import * as Font from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from 'react';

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
					'BreeSerif_Regular': require('../assets/fonts/Bree-Serif-Regular.otf'),
					'BreeSerif_Italic': require('../assets/fonts/Bree-Serif-Italic.otf'),
					'BreeSerif_Bold': require('../assets/fonts/Bree-Serif-Bold.otf'),
					'BreeSerif_BoldItalic': require('../assets/fonts/Bree-Serif-Bold-Italic.otf'),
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
