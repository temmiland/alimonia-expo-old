import * as actionTypes from "./actionTypes"

const initialState: RecipeState = {
	recipes: [
		{
			id: 1,
			title: "post 1"
		},
		{
			id: 2,
			title: "post 2"
		},
		{
			id: 3,
			title: "post 3"
		},
		{
			id: 4,
			title: "post 4"
		},
		{
			id: 5,
			title: "post 5"
		},
		{
			id: 6,
			title: "post 6"
		},
		{
			id: 7,
			title: "post 7"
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
