import { StyleSheet } from 'react-native';

import { Text, View } from '../components/Themed';
import { RootTabScreenProps } from '../types';
import { LinearGradient } from 'expo-linear-gradient';
import IconNoRecipes from '../assets/images/no_recipes.svg';
import i18n from '../i18n';


export default function RecipesScreen({ navigation }: RootTabScreenProps<'Recipes'>) {
  return (
    <View style={styles.container}>
		<LinearGradient
        colors={['rgba(77, 132, 30, 0.4)', 'transparent']}
        style={styles.background}
      />
	  <IconNoRecipes width={250} height={250} />
      <Text
        style={{
			alignItems: 'center',
			marginHorizontal: 35,
			textAlign: 'center',
			lineHeight: 25,
			fontSize: 17
		}}
          lightColor="rgba(0,0,0,0.8)"
          darkColor="rgba(255,255,255,0.8)">
          { i18n.t('screens.Recipes.no_recipes_found') }
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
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
    height: '200%',
    width: '250%',
    transform: [{ rotate: '45deg' }],
  }
});
