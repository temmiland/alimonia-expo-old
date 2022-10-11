import React from 'react';
import { Pressable } from 'react-native';
import styled from 'styled-components/native';

interface RecipeCardPressableProps {
	ownKey: number,
	pressedKey: number | undefined,
	onPressIn: Function,
	onPressOut: Function,
	children: React.ReactNode
};

export const RecipeCardPressable = styled(Pressable)`
	background-color: ${(p: RecipeCardPressableProps) => (
		p.pressedKey === p.ownKey
			? '#1e211f'
			: '#232624'
	)};
	width: 90%;
	min-height: 210px;
	borderRadius: 10px;
	margin: 8%;
	marginTop: 2%;
	marginBottom: 2%;
	shadow-color: #000;
	shadow-offset: 0px 2px;
	shadow-opacity: 0.25;
	shadow-radius: 3.84px;
	elevation: 5;
	${(p: RecipeCardPressableProps) => (
		p.ownKey % 2 == 0
			? 'margin-right: 2%;'
			: 'margin-left: 2%;'
	)}
`;