import { View, Text, Pressable } from 'react-native';
import { styles } from './Styles';

export default function Quest02({ navigation, route }: any) {

    const enviaResposta = (resposta: string) => {
        let pontos = route.params?.pontos || 0; // Recupera a pontuação atual ou define como 0 se não existir
        if (resposta == '1') {
            pontos++
        }
        navigation.navigate('Final', { pontos: pontos });
    };

    return (
        <View style={styles.container}>
            <Text>Pergunta 02</Text>
            <Pressable style={styles.button} onPress={() => enviaResposta("1")}>
                <Text style={styles.btn_text}>Resposta 1</Text>
            </Pressable>
            <Pressable style={styles.button} onPress={() => enviaResposta("2")}>
                <Text style={styles.btn_text}>Resposta 2</Text>
            </Pressable>
        </View>
    );
}