import React, { useState } from "react";
import { Platform, TouchableOpacity, TextInput, View } from 'react-native';
import { Dispatch } from "redux";
import { useDispatch } from "react-redux";
import { RootStackScreenProps } from "../types";
import { addRecipe } from "../store/actionCreators";
import { AlimoniaView } from '../components/AlimoniaView';
import { Text, ModalLeft, ModalRight, ModalHeader, InputText } from "../components/Typography";
import i18n from "../i18n";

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
					position: 'relative',
					top: 0,
					backgroundColor: 'transparent',
					width: '100%',
					height: '100%'
				}}
			>
				<TouchableOpacity
					onPress={ closeModal }
					activeOpacity={0.1}
					style={{
						position: 'absolute',
						top: Platform.OS === 'ios' ? 15 : 35,
						left: Platform.OS === 'ios' ? 20 : 20,
						zIndex: 99999,
						elevation: 99999,
						width: '45%',
						height: 25,
						borderRadius: 5,
						alignItems: Platform.OS === 'ios' ? 'baseline' : 'center'
					}}
				>
					<ModalLeft children={ i18n.t('screens.AddRecipes.cancel') } />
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
					activeOpacity={0.1}
					style={{
						position: 'absolute',
						top: Platform.OS === 'ios' ? 15 : 35,
						right: Platform.OS === 'ios' ? 20 : 20,
						zIndex: 99999,
						elevation: 99999,
						width: '45%',
						height: 25,
						borderRadius: 5,
						alignItems: Platform.OS === 'ios' ? 'baseline' : 'center'
					}}
				>
					<ModalRight active={!recipeName} children={ i18n.t('screens.AddRecipes.add') } />
				</TouchableOpacity>
				<ModalHeader children={ i18n.t('screens.AddRecipes.new_recipe') } />
				<InputText children={ i18n.t('screens.AddRecipes.recipe_name') } />
				<TextInput
					style={{
						height: 50,
						margin: 12,
						marginTop: 6,
						borderWidth: 1,
						padding: 10,
						backgroundColor: '#fff',
						borderRadius: 10,
						color: '#000',
						fontFamily: 'BreeSerif_Regular'
					}}
					placeholder={ i18n.t('screens.AddRecipes.recipe_name_example') }
					placeholderTextColor="#b4b4b4"
					onChangeText={ setRecipeName }
				/>
			</View>
		</AlimoniaView>
	);
}
