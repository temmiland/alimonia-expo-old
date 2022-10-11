import styled from 'styled-components/native';
import { Image } from 'react-native';
import recipePlaceholder from '../../assets/images/recipe_placeholder.jpeg';

interface RecipeCardImageProps {
	source?: any,
	ownKey: number
	pressedKey: number | undefined,
};

export const RecipeCardImage = styled(Image).attrs(() => ({
	source: recipePlaceholder
  }))`
	width: 100%;
	height: 161px;
	border-top-left-radius: 10px;
	border-top-right-radius: 10px;
	opacity: ${ (p: RecipeCardImageProps) => p.pressedKey === p.ownKey ? 0.5 : 1 };
`;