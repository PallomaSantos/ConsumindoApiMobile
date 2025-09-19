import React, { useState, useEffect } from "react";
import { 
  Text, 
  View, 
  FlatList, 
} from "react-native";
import estilos from './components/estiloApp';

const requisicao = async (callback) => {
  try {
    const resposta = await fetch("https://parallelum.com.br/fipe/api/v1/carros/marcas");
    const dados = await resposta.json();
    callback(dados);
  } catch (erro) {
    console.error("Erro ao buscar as marcas:", erro);
    callback([]); 
  }
};

export default function App() {

  const [listaDeMarcas, setListaDeMarcas] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    requisicao((dadosRecebidos) => {
      setListaDeMarcas(dadosRecebidos);
      setCarregando(false);
    });
  }, []);

  return (
    <View style={estilos.containerPrincipal}>
      <Text style={estilos.titulo}>FIPE - Marcas</Text>
      
      {carregando ? (
        <View style={estilos.containerCarregando}>
            <Text style={estilos.textoCarregando}>Carregando...</Text>
        </View>
      ) : (
        <FlatList
          data={listaDeMarcas}
          renderItem={({ item }) => (
            <View style={estilos.itemDaLista}>
              <Text style={estilos.textoPrincipal}>Marca: {item.nome}</Text>
              <Text style={estilos.textoSecundario}>Código: {item.codigo}</Text>
            </View>
          )}
          keyExtractor={item => item.codigo.toString()}
        />
      )}
    </View>
  );
}

