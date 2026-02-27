import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function App() {

  const [ contador, setContador ] = useState(0);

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
      <View style={styles.cardContador}>
        <Text style={styles.titulo}>Contador</Text>
        <Text style={styles.numero}>{contador}</Text>
        
        <View style={styles.botoesContainer}>
          <TouchableOpacity style={[styles.botao, styles.botaoDecrementar]} onPress={decrementar}>
            <Text style={styles.textoBotao}>-</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={[styles.botao, styles.botaoResetar]} onPress={resetar}>
            <Text style={styles.textoBotao}>Resetar</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={[styles.botao, styles.botaoIncrementar]} onPress={incrementar}>
            <Text style={styles.textoBotao}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020204', 
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 15,
  },
  cardContador: {
    backgroundColor: 'rgba(174, 0, 255, 0.14)',
    borderRadius: 35,
    padding: 30,
    alignItems: 'center',
    width: '100%',
    maxWidth: 380,
    borderWidth: 1.5,
    borderColor: 'rgba(168, 85, 247, 0.3)', 
    shadowColor: '#a955f771', 
    shadowOpacity: 0.6,
    shadowRadius: 60,
    elevation: 20,
  },
  titulo: {
    fontSize: 26,
    fontWeight: '900', 
    color: '#a855f7', 
    marginBottom: 5,
    textTransform: 'uppercase',
  },
  numero: {
    fontSize: 110, 
    fontWeight: '500', 
    color: '#fff',
    lineHeight: 110, 
    marginBottom: 30,
    textShadowColor: 'rgba(168, 85, 247, 0.9)',
    textShadowRadius: 15,
  },
  botoesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    gap: 10,
  },
  botao: {
    height: 65,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
  },
 
  botaoIncrementar: {
    flex: 1,
    backgroundColor: 'rgba(168, 85, 247, 0.15)',
    borderColor: '#a855f7', 
  },
  botaoDecrementar: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  botaoResetar: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  textoBotao: {
    color: '#fff',
    fontSize: 17, 
    fontWeight: '400', 
  },
});