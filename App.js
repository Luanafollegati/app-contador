import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function App() {
  const [contador, setContador] = useState(0);

  const incrementar = () => {
    setContador(contador + 1);
  };

  const decrementar = () => {
    setContador(contador - 1);
  };

  const resetar = () => {
    setContador(0);
  };

  return (
    <View style={styles.container}>
      <View style={[styles.bolinha, { top: 50, left: 30 }]} />
      <View style={[styles.bolinha, { top: 120, right: 40 }]} />
      <View style={[styles.bolinha, { top: 250, left: 70 }]} />
      <View style={[styles.bolinha, { top: 350, right: 80 }]} />
      <View style={[styles.bolinha, { bottom: 250, left: 50 }]} />
      <View style={[styles.bolinha, { bottom: 150, right: 30 }]} />
      <View style={[styles.bolinha, { bottom: 80, left: 100 }]} />
      <View style={[styles.bolinha, { bottom: 40, right: 120 }]} />
      

      <View style={styles.cardContador}>
        <Text style={styles.titulo}>Contador</Text>

        <Text style={styles.numero}>{contador}</Text>

        <View style={styles.botoesContainer}>
          <TouchableOpacity
            style={[styles.botao, styles.botaoDecrementar]}
            onPress={decrementar}
          >
            <Text style={styles.textoBotao}>-</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.botao, styles.botaoResetar]}
            onPress={resetar}
          >
            <Text style={styles.textoBotao}>Resetar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.botao, styles.botaoIncrementar]}
            onPress={incrementar}
          >
            <Text style={styles.textoBotao}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f792c5',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 15,
  },

  bolinha: {
    position: 'absolute',
    width: 25,
    height: 25,
    borderRadius: 12.5,
    backgroundColor: '#fff',
    opacity: 0.9,
  },

  cardContador: {
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    borderRadius: 35,
    padding: 30,
    alignItems: 'center',
    width: '100%',
    maxWidth: 380,
    borderWidth: 3,
    borderColor: '#fff',
    shadowColor: '#f792c5',
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 10,
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
    textTransform: 'uppercase',
  },

  numero: {
    fontSize: 110,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 30,
    textShadowColor: 'rgba(255,255,255,0.8)',
    textShadowRadius: 10,
  },

  botoesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    gap: 10,
  },

  botao: {
    flex: 1,
    height: 65,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
  },

  botaoIncrementar: {
    backgroundColor: '#f792c5',
    borderColor: '#fff',
  },

  botaoDecrementar: {
    backgroundColor: '#f792c5',
    borderColor: '#fff',
  },

  botaoResetar: {
    backgroundColor: '#f792c5',
    borderColor: '#fff',
  },

  textoBotao: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});