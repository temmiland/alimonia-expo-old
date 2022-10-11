import * as actionTypes from "./actionTypes"

const initialState: RecipeState = {
	recipes: [
		{
			id: '1',
			title: "Cremiges Kartoffelpüree mit Parmesan & Kürbisragout"
		},
		{
			id: '2',
			title: "Lachs mit karamellisiertem Zitrus-Rosenkohl & Granatapfel"
		},
		{
			id: '3',
			title: "Lachs"
		},
		{
			id: '4',
			title: "Lachs mit karamellisiertem Lachs mit karamellisiertem Zitrus-Rosenkohl & Granatapfel & Lachs mit karamellisiertem Zitrus-Rosenkohl & Granatapfel"
		},
		{
			id: '5',
			title: "Lachs mit karamellisiertem"
		},
		{
			id: '6',
			title: "Lachs mit karamellisiertem Lachs mit karamellisiertem Zitrus-Rosenkohl"
		}
	],
}

const reducer = (
	state: RecipeState = initialState,
	action: RecipeAction
): RecipeState => {
	switch (action.type) {
		case actionTypes.ADD_RECIPE:
			const newRecipe: IRecipe = {
				id: (Math.random() + 1).toString(36).substring(7), // not really unique
				title: action.recipe.title
			}
			return {
				...state,
				recipes: state.recipes.concat(newRecipe),
			}
		case actionTypes.REMOVE_RECIPE:
			const updatedRecipes: IRecipe[] = state.recipes.filter(
				recipe => recipe.id !== action.recipe.id
			)
			return {
				...state,
				recipes: updatedRecipes,
			}
	}
	return state
}

export default reducer
