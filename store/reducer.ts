import * as actionTypes from "./actionTypes"

const initialState: RecipeState = {
	recipes: [
		{
			id: 1,
			title: "Cremiges Kartoffelpüree mit Parmesan & Kürbisragout"
		},
		{
			id: 2,
			title: "Lachs mit karamellisiertem Zitrus-Rosenkohl & Granatapfel"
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
				id: Math.random(), // not really unique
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
