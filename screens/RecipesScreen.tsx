import { Text, View } from '../components/Themed';
import { RootTabScreenProps } from '../types';
import IconNoRecipes from '../assets/images/no_recipes.svg';
import recipePlaceholder from '../assets/images/recipe_placeholder.jpeg';
import i18n from '../i18n';
import * as React from "react";
import { useSelector, shallowEqual, useDispatch } from "react-redux";
import { AlimoniaView } from '../components/AlimoniaView';
import { Platform, SafeAreaView, ScrollView, Image } from 'react-native';

export default function RecipesScreen({ navigation }: RootTabScreenProps<'Recipes'>) {

	const recipes: readonly IRecipe[] = useSelector(
		(state: RecipeState) => state.recipes,
		shallowEqual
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
										<View
											key={i}
											style={[
												{
													backgroundColor: '#232624',
													width: '44%',
													height: 250,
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
											<Image
												style={{
													width: '100%',
													height: '70%',
													borderTopLeftRadius: 10,
													borderTopRightRadius: 10
												}}
												source={ recipePlaceholder }
											/>
											<Text
												style={{
													marginTop: 3,
													marginLeft: 5,
													marginRight: 5,
													textAlign: 'left',
													lineHeight: 20,
													fontSize: 13,
													fontWeight: '600',
													height: '19%'
												}}
												lightColor="rgba(0,0,0,0.8)"
												darkColor="rgba(255,255,255,0.8)"
											>
												{ recipe.title }
											</Text>
											<Text
												style={{
													marginTop: 1,
													marginLeft: 6,
													textAlign: 'left',
													fontSize: 12
												}}
												lightColor="rgba(0,0,0,0.8)"
												darkColor="rgba(255,255,255,0.8)"
											>
												{ "#vegan and 4 more" }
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
									textAlign: 'left',
									lineHeight: 25,
									fontSize: 14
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
