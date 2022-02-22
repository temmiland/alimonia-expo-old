import { TouchableOpacity, View } from 'react-native';
import { RootStackScreenProps } from '../types';
import i18n from '../i18n';
import { NotFoundLink, NotFoundText, NotFoundTitle } from '../components/Typography';
import IconNotFound from '../assets/images/not_found.svg';

export default function NotFoundScreen({ navigation }: RootStackScreenProps<'NotFound'>) {
	return (
		<View style={{
			flex: 1,
			alignItems: 'center',
			justifyContent: 'center',
			padding: 20,
			backgroundColor: '#212124'
		}}>
			<IconNotFound width={250} height={250} />
			<NotFoundTitle children={i18n.t('screens.NotFound.missing')} />
			<NotFoundText children={i18n.t('screens.NotFound.explanation')} />
			<TouchableOpacity
				onPress={() => navigation.replace('Root')}
			>
				<NotFoundLink children={i18n.t('screens.NotFound.return')} />
			</TouchableOpacity>
		</View>
	);
}
