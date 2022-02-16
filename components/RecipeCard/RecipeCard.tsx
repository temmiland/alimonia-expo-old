import React from "react";
import { RecipeCardImage } from "./RecipeCardImage";
import { RecipeCardTitle } from "./RecipeCardTitle";
import { RecipeCardPressable } from "./RecipeCardPressable";

export interface RecipeCardProps {
	ownKey: number,
	pressedKey: number | undefined,
	setPressedKey: Function,
	recipe: IRecipe
}

export class RecipeCard extends React.Component<RecipeCardProps, object> {

	render() {
		const { ownKey, pressedKey, setPressedKey, recipe } = this.props;
		return (
			<RecipeCardPressable
				ownKey={ownKey}
				pressedKey={pressedKey}
				onPressIn={ () => { setPressedKey(ownKey) } }
				onPressOut={ () => { setPressedKey(undefined) } }
			>
				<RecipeCardImage
					ownKey={ownKey}
					pressedKey={pressedKey}
				/>
				<RecipeCardTitle
					ownKey={ownKey}
					pressedKey={pressedKey}
				>
					{ recipe.title }
				</RecipeCardTitle>
			</RecipeCardPressable>
		)
	}
}