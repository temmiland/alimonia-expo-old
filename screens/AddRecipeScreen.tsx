import React, { useState } from "react";
import { Platform, TouchableOpacity, TextInput } from 'react-native';
import { AlimoniaView } from '../components/AlimoniaView';
import { Text, View } from '../components/Themed';
import { Dispatch } from "redux";
import { useDispatch } from "react-redux";
import { addRecipe } from "../store/actionCreators";
import { RootStackScreenProps } from "../types";

export default function AddRecipeScreen({ navigation }: RootStackScreenProps<'AddRecipe'>) {

	const dispatch: Dispatch<any> = useDispatch();

	const closeModal = () => navigation.pop();

	const saveRecipe = React.useCallback(
		(recipe: IRecipe) => {
			closeModal();
			return dispatch(addRecipe(recipe))
		},
		[dispatch]
	);

	const [recipeName, setRecipeName] = useState("");

	return (
		<AlimoniaView
			navigation={undefined}
			addScreen={undefined}
		>
			<View
				style={{
					position: 'absolute',
					top: 20,
					backgroundColor: 'transparent',
					width: '100%'
				}}
			>
				<TouchableOpacity
					onPress={ closeModal }
					activeOpacity={0.97}
					style={{
						position: 'absolute',
						top: Platform.OS === 'ios' ? 5 : 20,
						left: Platform.OS === 'ios' ? 15 : 20,
						zIndex: 99999,
						elevation: 99999,
						width: 100,
						height: 25,
						borderRadius: 5,
						alignItems: Platform.OS === 'ios' ? 'baseline' : 'center',
					}}
				>
					<Text
						style={{
							textAlign: 'left',
							fontSize: 16
						}}
					>
						Abbrechen
					</Text>	
				</TouchableOpacity>
				<TouchableOpacity
					disabled={!recipeName}
					onPress={() => recipeName
						? (
							saveRecipe({
								id: 1,
								title: recipeName
							})
						)
						: ('')
					}
					activeOpacity={0.97}
					style={{
						position: 'absolute',
						top: Platform.OS === 'ios' ? 5 : 20,
						right: Platform.OS === 'ios' ? 15 : 20,
						zIndex: 99999,
						elevation: 99999,
						width: 100,
						height: 25,
						borderRadius: 5,
						alignItems: Platform.OS === 'ios' ? 'baseline' : 'center',
					}}
				>
					<Text
						style={{
							textAlign: 'right',
							fontSize: 16,
							fontWeight: '600',
							color: !recipeName ? '#b4b4b4' : '#fff',
						}}
					>
						Hinzufügen
					</Text>
				</TouchableOpacity>
				<Text
					style={{
						marginTop: Platform.OS === 'ios' ? 50 : 80,
						marginLeft: 15,
						textAlign: 'left',
						fontSize: 34,
						fontWeight: '600',
						position: 'relative'
					}}
				>
					Neues Rezept
				</Text>
				<Text
					style={{
						marginTop: 40,
						marginLeft: 18,
						textAlign: 'left',
						fontSize: 12,
						fontWeight: '600',
						position: 'relative'
					}}
				>
					Rezeptname
				</Text>
				<TextInput
					style={{
						height: 50,
						margin: 12,
						marginTop: 6,
						borderWidth: 1,
						padding: 10,
						backgroundColor: '#fff',
						borderRadius: 10,
						color: '#000'
					}}
					placeholder="Eierkuchen"
					placeholderTextColor="#212124"
					onChangeText={setRecipeName}
				/>
			</View>
		</AlimoniaView>
	);
}
