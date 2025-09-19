import { StyleSheet } from 'react-native';

const estilos = StyleSheet.create({
  containerPrincipal: {
    flex: 1,
    backgroundColor: '#121212',

    paddingTop: 40,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#EAEAEA',
    textAlign: 'center',
    marginBottom: 20,
  },

  containerCarregando: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoCarregando: {
    fontSize: 18,
    color: '#FFF',
  },
  itemDaLista: {
    backgroundColor: '#1E1E1E',
    padding: 15,
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#333',
  },
  textoPrincipal: {
    fontSize: 18,
    color: '#E1E1E1',
    fontWeight: 'bold',
  },
  textoSecundario: {
    fontSize: 14,
    color: '#A0A0A0',
    marginTop: 5,
  },
});


export default estilos;
