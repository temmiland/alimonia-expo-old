interface IRecipe {
	id: string
	title: string
}

type RecipeState = {
	recipes: IRecipe[]
}

type RecipeAction = {
	type: string
	recipe: IRecipe
}

type DispatchType = (args: RecipeAction) => RecipeAction