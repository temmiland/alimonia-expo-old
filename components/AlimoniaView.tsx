
import React from 'react'; import moment from 'moment';
import { CompositeNavigationProp } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList, RootTabParamList } from '../types';
import { Text, View } from './Themed';
import { Plus, Settings } from 'react-native-feather';
import { Platform, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import i18n from '../i18n';

export interface AlimoniaViewProps {
	navigation: CompositeNavigationProp<
		BottomTabNavigationProp<RootTabParamList, keyof RootTabParamList>,
		NativeStackNavigationProp<RootStackParamList, keyof RootStackParamList>
	> | undefined,
	addScreen: keyof RootStackParamList | keyof RootTabParamList | undefined,
	children: React.ReactNode
};

export class AlimoniaView extends React.Component<AlimoniaViewProps, object> {

	render() {
		const { navigation, addScreen, children } = this.props;
		return (
			<View style={styles.container}>
				<LinearGradient
					colors={['rgba(77, 132, 30, 0.6)', 'transparent']}
					style={styles.background}
				/>
				{
					navigation && addScreen
					? (
						<View
							style={{
								zIndex: 99999,
								width: '100%',
								position: 'absolute',
								top: 5,
								backgroundColor: 'transparent'
							}}
						>
							<Text
								style={{
									top: 70,
									left: 25,
									fontSize: 24,
									fontWeight: '600',
								}}
							>
								{i18n.t('header.hello') + ' ' + 'Temmi'}
							</Text>
							<Text
								style={{
									top: 68,
									left: 25
								}}
							>
								<Text
									style={{
										fontSize: 14,
										fontWeight: '300',
										display: 'flex'
									}}
								>
									{
										i18n.t('header.greetings')[
											moment().hour() >= 0 && moment().hour() <= 4
												? 1
												: moment().hour() >= 4 && moment().hour() <= 11
													? 3
													: moment().hour() >= 11 && moment().hour() <= 13
														? 4
														: moment().hour() >= 13 && moment().hour() <= 18
															? 0
															: moment().hour() >= 18 && moment().hour() <= 21
																? 2
																: 1
										]
									}
								</Text>
								<Text
									style={{
										fontSize: 13,
									}}
								>
									{
										i18n.t('header.greetingsEmojis')[
											moment().hour() >= 0 && moment().hour() <= 4
												? 1
												: moment().hour() >= 4 && moment().hour() <= 11
													? 3
													: moment().hour() >= 11 && moment().hour() <= 13
														? 4
														: moment().hour() >= 13 && moment().hour() <= 18
															? 0
															: moment().hour() >= 18 && moment().hour() <= 21
																? 2
																: 1
										]
									}
								</Text>
							</Text>
							<TouchableOpacity
								activeOpacity={0.97}
								onPress={() => { navigation.navigate(addScreen) }}
								style={{
									position: 'relative',
									top: 23,
									right: Platform.OS === 'ios' ? -255 : -270,
									zIndex: 99999,
									elevation: 99999,
									width: 50,
									height: 50,
									borderRadius: 5
								}}
							>
								<Plus
									color="white"
									style={{
										position: 'relative',
										top: 13,
										left: 13
									}}
								/>
							</TouchableOpacity>
							<TouchableOpacity
								activeOpacity={0.97}
								onPress={() => { navigation.navigate('NotFound') }}
								style={{
									position: 'relative',
									top: -27,
									right: Platform.OS === 'ios' ? -310 : -330,
									zIndex: 99999,
									elevation: 99999,
									width: 50,
									height: 50,
									borderRadius: 5
								}}
							>
								<Settings
									color="white"
									style={{
										position: 'relative',
										top: 13,
										left: 13
									}}
								/>
							</TouchableOpacity>
						</View>
					)
					: (<></>)
				}
				{children}
			</View>
		);
	}
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		alignItems: 'center',
		justifyContent: 'center',
		backgroundColor: '#101010',
	},
	title: {
		fontSize: 20,
		fontWeight: 'bold',
	},
	separator: {
		marginVertical: 30,
		height: 1,
		width: '80%',
	},
	background: {
		position: 'absolute',
		right: 0,
		left: -255,
		top: -300,
		height: '150%',
		width: '250%',
		transform: [{ rotate: '40deg' }],
		opacity: Platform.OS === 'android' ? 0.3 : 1
	}
});
