import { StyleSheet } from 'react-native';

import { Text, View } from '../components/Themed';
import { RootTabScreenProps } from '../types';
import { LinearGradient } from 'expo-linear-gradient';
import IconEmptyCart from '../assets/images/empty_cart.svg';
import i18n from '../i18n';


export default function ShoppingListScreen({ navigation }: RootTabScreenProps<'Recipes'>) {
  return (
    <View style={styles.container}>
		<LinearGradient
        colors={['rgba(77, 132, 30, 0.4)', 'transparent']}
        style={styles.background}
      />
	  <IconEmptyCart width={180} height={250} />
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
          { i18n.t('screens.ShoppingList.empty_cart') }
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
