interface IRecipe {
	id: number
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