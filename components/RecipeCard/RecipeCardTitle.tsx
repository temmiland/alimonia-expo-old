import { Platform } from 'react-native';
import styled from 'styled-components/native';
import { Text } from '../Typography';

interface RecipeCardTitleProps {
	ownKey: number,
	pressedKey: number | undefined,
	children: string
};

export const RecipeCardTitle = styled(Text)`
	margin: 4px 5px;
	text-align: left;
	line-height: ${Platform.OS === 'ios' ? '20px' : '17px'};
	font-size: 13px;
	color: ${(p: RecipeCardTitleProps) => (
		p.pressedKey === p.ownKey
			? 'rgba(255,255,255,0.5)'
			: 'rgba(255,255,255,0.8)'
	)};
`;