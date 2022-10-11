import React, { ReactElement, useState } from "react";
import { Platform, SafeAreaView, View } from 'react-native';
import { useSelector, shallowEqual } from "react-redux";
import MasonryList from '@react-native-seoul/masonry-list';
import { RootTabScreenProps } from '../types';
import IconNoRecipes from '../assets/images/no_recipes.svg';
import i18n from '../i18n';
import { isEmpty } from 'lodash';
import { AlimoniaView } from '../components/AlimoniaView';
import { RecipeCard } from '../components/RecipeCard/RecipeCard';
import { EmptyPageTitle } from "../components/Typography";

export default function RecipesScreen({ navigation }: RootTabScreenProps<'Recipes'>) {

	const [pressedKey, setPressedKey] = useState<number | undefined>(undefined);

	const recipes: IRecipe[] = useSelector(
		(state: RecipeState) => state.recipes,
		shallowEqual
	)

	return (
		<AlimoniaView navigation={navigation} addScreen="AddRecipe">
			{
				!isEmpty(recipes)
					? (
						<SafeAreaView
								style={{
									flex: 1,
									backgroundColor: 'transparent',
									width: '100%',
									top: Platform.OS === 'ios' ? 140 : 150,
									marginBottom: Platform.OS === 'ios' ? 140 : 160
								}}
							>
							<MasonryList
								keyExtractor={(item: IRecipe): string => item.id}
								ListHeaderComponent={<View />}
								numColumns={2}
								data={recipes}
								style={{
									flexDirection: 'row',
									flexWrap: 'wrap'
								}}
								renderItem={
									({ item, i }: { item: any; i: number; }): ReactElement => (
										<RecipeCard
											key={i}
											ownKey={i}
											pressedKey={pressedKey}
											setPressedKey={setPressedKey}
											recipe={item}
										/>
									)
								}
							/>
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
