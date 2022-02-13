import { Text } from '../components/Themed';
import { RootTabScreenProps } from '../types';
import IconEmptyCart from '../assets/images/empty_cart.svg';
import i18n from '../i18n';
import { AlimoniaView } from '../components/AlimoniaView';


export default function ShoppingListScreen({ navigation }: RootTabScreenProps<'Recipes'>) {
	return (
		<AlimoniaView navigation={navigation} addScreen="AddRecipe">
			<IconEmptyCart width="55%" height="40%" style={{ marginTop: 50 }} />
			<Text
				style={{
					alignItems: 'center',
					marginHorizontal: 35,
					textAlign: 'center',
					lineHeight: 25,
					fontSize: 16
				}}
				lightColor="rgba(0,0,0,0.8)"
				darkColor="rgba(255,255,255,0.8)"
			>
				{i18n.t('screens.ShoppingList.empty_cart')}
			</Text>
		</AlimoniaView>
	);
}
