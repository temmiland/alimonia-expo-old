import { Platform } from 'react-native';
import styled from 'styled-components/native';
import { Text } from '../Themed';

interface RecipeCardTitleProps {
	ownKey: number,
	pressedKey: number | undefined,
	children: string
};

export const RecipeCardTitle = styled(Text)`
	margin-top: 3px;
	margin-left: 5px;
	margin-right: 5px;
	text-align: left;
	lineHeight: ${Platform.OS === 'ios' ? '20px' : '17px'};
	fontSize: 13px;
	fontWeight: 600;
	height: ${Platform.OS === 'ios' ? '19%' : '15%'};
	color: ${(p: RecipeCardTitleProps) => (
		p.pressedKey === p.ownKey
			? 'rgba(255,255,255,0.5)'
			: 'rgba(255,255,255,0.8)'
	)};
`;