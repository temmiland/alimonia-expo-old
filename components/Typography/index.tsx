import { Text as DefaultText, Platform } from 'react-native';
import styled from 'styled-components/native';

type TextProps = {
	margin?: string,
	padding?: string,
	fontSize?: string,
	active?: boolean,
} & DefaultText['props'];

export const Text = styled(DefaultText)<TextProps>`
	margin: ${ p => p.margin ? p.margin : '0px' };
	padding: ${ p => p.padding ? p.padding : '0px' };
	text-align: left;
	font-size: ${ p => p.fontSize };
	color: #fff;
	font-family: 'Lato_400Regular';
`;

export const TextItalic = styled(Text)<TextProps>`
	font-family: 'Lato_400Regular_Italic';
`;

export const TextBold = styled(Text)<TextProps>`
	font-family: 'Lato_700Bold';
`;

export const TextBoldItalic = styled(Text)<TextProps>`
	font-family: 'Lato_700Bold_Italic';
`;

export const HeaderTitle = styled(TextBold)<TextProps>`
	top: 65px;
	left: 25px;
	font-size: 24px;
`;

export const HeaderSubTitle = styled(Text)<TextProps>`
	top: 62px;
	left: 25px;
	font-size: 14px;
`;

export const EmptyPageTitle = styled(Text)<TextProps>`
	text-align: center;
	font-weight: 600;
	margin-horizontal: 35px;
	line-height: 25px;
	font-size: 16px;
`;

export const NotFoundTitle = styled(TextBold)<TextProps>`
	text-align: center;
	font-size: 19px;
`;

export const NotFoundText = styled(Text)<TextProps>`
	text-align: center;
	font-size: 15px;
	margin-top: 16px;
	padding-vertical: 15px;
`;

export const NotFoundLink = styled(Text)<TextProps>`
	text-align: center;
	margin-top: 16px;
	font-size: 14px;
	color: #2e78b7;
`;

export const ModalLeft = styled(Text)<TextProps>`
	width: 100%;
	text-align: left;
	font-size: 16px;
`;

export const ModalRight = styled(TextBold)<TextProps>`
	width: 100%;
	text-align: right;
	font-size: 16px;
	color: ${ p => p.active ? '#b4b4b4' : '#fff' };
`;

export const ModalHeader = styled(TextBold)<TextProps>`
	margin-top: ${Platform.OS === 'ios' ? '50px' : '80px'};
	margin-left: 15px;
	text-align: left;
	font-size: 34px;
	position: relative;
`;

export const InputText = styled(TextBold)<TextProps>`
	margin-top: 40px;
	margin-left: 18px;
	font-size: 12px;
	position: relative;
`;
