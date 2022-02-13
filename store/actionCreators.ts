import * as actionTypes from "./actionTypes"

export function addRecipe(recipe: IRecipe) {
	const action: RecipeAction = {
		type: actionTypes.ADD_RECIPE,
		recipe,
	}

	return action;
}

export function removeRecipe(recipe: IRecipe) {
	const action: RecipeAction = {
		type: actionTypes.REMOVE_RECIPE,
		recipe,
	}
	return action;
}

export function simulateHttpRequest(action: RecipeAction) {
	return (dispatch: DispatchType) => {
		setTimeout(() => {
			dispatch(action)
		}, 500)
	}
}
