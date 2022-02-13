import { Text, View } from '../components/Themed';
import { RootTabScreenProps } from '../types';
import IconNoRecipes from '../assets/images/no_recipes.svg';
import i18n from '../i18n';
import * as React from "react"
import { useSelector, shallowEqual, useDispatch } from "react-redux"
import { addRecipe, removeRecipe } from "../store/actionCreators"
import { Dispatch } from "redux"
import { AlimoniaView } from '../components/AlimoniaView';
import { Platform, SafeAreaView, ScrollView, StatusBar } from 'react-native';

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
			{
				recipes
					? (
						<SafeAreaView>
							<ScrollView
								style={{
									backgroundColor: 'transparent',
									width: '100%',
									top: Platform.OS === 'ios' ? 100 : 150,
									marginBottom: Platform.OS === 'ios' ? 105 : 160
								}}
								contentContainerStyle={{
									flexDirection: 'row',
									flexWrap: 'wrap'
								}}
							>
								{
									recipes.map((recipe, i) => (
										<View
											key={i}
											style={[
												{
													backgroundColor: '#232624',
													width: '44%',
													height: 200,
													borderRadius: 10,
													margin: '4%',
													marginTop: '2%',
													marginBottom: '2%',
													shadowColor: "#000",
													shadowOffset: {
														width: 0,
														height: 2,
													},
													shadowOpacity: 0.25,
													shadowRadius: 3.84,
													
													elevation: 5,
												},
												i % 2 == 0
													? {
														marginRight: '2%'
													}
													: {
														marginLeft: '2%'
													}
											]
											}
										>
											<Text
												style={{
													alignItems: 'center',
													marginTop: 10,
													textAlign: 'center',
													lineHeight: 25,
													fontSize: 18
												}}
												lightColor="rgba(0,0,0,0.8)"
												darkColor="rgba(255,255,255,0.8)"
											>
												{ recipe.title }
											</Text>
										</View>
									))
								}
							</ScrollView>
						</SafeAreaView>
						
					)
					: (
						<>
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
								darkColor="rgba(255,255,255,0.8)"
							>
								{ i18n.t('screens.Recipes.no_recipes_found') }
							</Text>
						</>
					)
			}
		</AlimoniaView>
	);
}
