import React from 'react';
import { View, Text } from 'react-native';
import { useState, useEffect } from 'react';

import { styles } from './Styles';

export default function Final({ route }: any) {

    const [pontuation, setPontuation] = useState(0);

    useEffect(() => {
        const pontos = route.params?.pontos || 0; // Recupera a pontuação atual ou define como 0 se não existir
        setPontuation(pontos);
    }, []);

    return (
        <View style={styles.container}>
            <Text style={styles.text}>🏆🏆🏆</Text>
            <Text style={styles.text}>Parabéns, você terminou o quiz!</Text>
            <Text style={styles.text}>Pontuação: {pontuation}</Text>
        </View>
    );
}







