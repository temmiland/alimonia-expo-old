import { RootTabScreenProps } from '../types';
import IconEmptyCart from '../assets/images/empty_cart.svg';
import i18n from '../i18n';
import { AlimoniaView } from '../components/AlimoniaView';
import { EmptyPageTitle } from '../components/Typography';


export default function ShoppingListScreen({ navigation }: RootTabScreenProps<'ShoppingList'>) {
	return (
		<AlimoniaView navigation={navigation} addScreen="AddRecipe">
			<IconEmptyCart width="55%" height="40%" style={{ marginTop: 50 }} />
			<EmptyPageTitle>
				{i18n.t('screens.ShoppingList.empty_cart')}
			</EmptyPageTitle>
		</AlimoniaView>
	);
}
