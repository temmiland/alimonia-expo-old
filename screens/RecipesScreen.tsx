import React, { useState } from "react";
import { Platform, SafeAreaView, ScrollView } from 'react-native';
import { useSelector, shallowEqual } from "react-redux";
import { RootTabScreenProps } from '../types';
import IconNoRecipes from '../assets/images/no_recipes.svg';
import i18n from '../i18n';
import { isEmpty } from 'lodash';
import { AlimoniaView } from '../components/AlimoniaView';
import { RecipeCard } from '../components/RecipeCard/RecipeCard';
import { EmptyPageTitle } from "../components/Typography";


export default function RecipesScreen({ navigation }: RootTabScreenProps<'Recipes'>) {

	const [pressedKey, setPressedKey] = useState<number | undefined>(undefined);

	const recipes: readonly IRecipe[] = useSelector(
		(state: RecipeState) => state.recipes,
		shallowEqual
	)

	return (
		<AlimoniaView navigation={navigation} addScreen="AddRecipe">
			{
				!isEmpty(recipes)
					? (
						<SafeAreaView>
							<ScrollView
								style={{
									backgroundColor: 'transparent',
									width: '100%',
									top: Platform.OS === 'ios' ? 105 : 150,
									marginBottom: Platform.OS === 'ios' ? 105 : 160
								}}
								contentContainerStyle={{
									flexDirection: 'row',
									flexWrap: 'wrap'
								}}
							>
								{
									recipes.map((recipe, i) => (
										<RecipeCard
											key={i}
											ownKey={i}
											pressedKey={pressedKey}
											setPressedKey={setPressedKey}
											recipe={recipe}
										/>
									))
								}
							</ScrollView>
						</SafeAreaView>
					)
					: (
						<>
							<IconNoRecipes width="75%" height="40%" style={{ marginTop: 50 }} />
							<EmptyPageTitle>
								{ i18n.t('screens.Recipes.no_recipes_found') }
							</EmptyPageTitle>
						</>
					)
			}
		</AlimoniaView>
	);
}
