import { Text } from '../components/Themed';
import { RootTabScreenProps } from '../types';
import IconNoRecipes from '../assets/images/no_recipes.svg';
import i18n from '../i18n';
import * as React from "react"
import { useSelector, shallowEqual, useDispatch } from "react-redux"
import { addRecipe, removeRecipe } from "../store/actionCreators"
import { Dispatch } from "redux"
import { AlimoniaView } from '../components/AlimoniaView';

export default function RecipesScreen({ navigation }: RootTabScreenProps<'Recipes'>) {
	const recipes: readonly IRecipe[] = useSelector(
		(state: RecipeState) => state.recipes,
		shallowEqual
	)

	const dispatch: Dispatch<any> = useDispatch()

	const saveRecipe = React.useCallback(
		(recipe: IRecipe) => dispatch(addRecipe(recipe)),
		[dispatch]
	)

	const deleteRecipe = React.useCallback(
		(recipe: IRecipe) => dispatch(removeRecipe(recipe)),
		[dispatch]
	)

	return (
		<AlimoniaView navigation={navigation} addScreen="AddRecipe">
			<IconNoRecipes width="75%" height="40%" style={{ marginTop: 50 }} />
			<Text
				style={{
					alignItems: 'center',
					marginHorizontal: 35,
					textAlign: 'center',
					lineHeight: 25,
					fontSize: 16
				}}
				lightColor="rgba(0,0,0,0.8)"
				darkColor="rgba(255,255,255,0.8)">
				{i18n.t('screens.Recipes.no_recipes_found')}
			</Text>
		</AlimoniaView>
	);
}
