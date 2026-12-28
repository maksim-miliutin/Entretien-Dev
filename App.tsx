import { StatusBar, Text } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function App()
{
	return (
		<SafeAreaProvider>
			<SafeAreaView style={{ flex: 1, backgroundColor: '#f4f3fc' }}>
				<StatusBar barStyle="dark-content" />
				<Text style={{ padding: 24, fontSize: 24 }}>Entretien Dev</Text>
			</SafeAreaView>
		</SafeAreaProvider>
	);
}
