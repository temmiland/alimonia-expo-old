import moment from 'moment';
import { Plus, Settings } from 'react-native-feather';
import i18n from '../i18n';
import { Text, TextProps } from './Themed';

export function AlimoniaHeader(props: TextProps) {
  return (
	  <>
	<Text
	{...props}
	style={[
		props.style,
		{
			top: 70,
			left: 25,
			fontSize: 25,
			fontWeight: '600'
		}
	]}
	>
		{ i18n.t('header.hello') + ' ' + 'Temmi' }
	</Text>
	<Text
	{...props}
	style={[
		props.style,
		{
			top: 70,
			left: 25,
			fontSize: 14,
			fontWeight: '300'
		}]}
	>
		{ 
			i18n.t('header.greetings')[
				moment().hour() >= 21 || moment().hour() <= 4
				? 1
				: moment().hour() >= 4 || moment().hour() <= 11
					? 3
					: moment().hour() >= 11 || moment().hour() <= 13
						? 4
						: moment().hour() >= 13 || moment().hour() <= 18
							? 0
							: moment().hour() >= 18 || moment().hour() <= 21
								? 2
								: 0
			]
		}
	</Text>
	{ props.headerRight() }
	</>
  );
}
