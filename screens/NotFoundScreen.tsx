import { StyleSheet, TouchableOpacity } from 'react-native';

import { Text, View } from '../components/Themed';
import { RootStackScreenProps } from '../types';
import IconNotFound from '../assets/images/not_found.svg';
import i18n from '../i18n';

export default function NotFoundScreen({ navigation }: RootStackScreenProps<'NotFound'>) {
  return (
    <View style={styles.container}>
	<IconNotFound width={250} height={250} />
      <Text style={styles.title}>{ i18n.t('screens.NotFound.missing') }</Text>
      <Text style={styles.link}>{ i18n.t('screens.NotFound.explanation') }</Text>
      <TouchableOpacity onPress={() => navigation.replace('Root')} style={styles.link}>
        <Text style={styles.linkText}>{ i18n.t('screens.NotFound.return') }</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
	backgroundColor: '#212124'
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
	textAlign: 'center'
  },
  link: {
    marginTop: 16,
    paddingVertical: 15,
	textAlign: 'center'
  },
  linkText: {
    fontSize: 15,
    color: '#2e78b7',
	textAlign: 'center'
  }
});
