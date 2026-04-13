import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";

const Botao = ({ onPress, title }: { onPress: () => void; title: string }) => (
  <TouchableOpacity onPress={onPress} style={styles.buttonContainer}>
    <Text style={styles.botao}>{title}</Text>
  </TouchableOpacity>
);

export default function App() {
  const [peso, setPeso] = useState<string>("");
  const [altura, setAltura] = useState<string>("");
  const [imc, setImc] = useState<number | null>(null); /* Define o imc como número ou null */
  const [nome, setNome] = useState<string>("");
  const [mensagem, setMensagem] = useState("");


  const calcularIMC = () => {
    const pesoNum = Number(peso);
    const alturaNum = Number(altura);

    if (pesoNum > 0 && alturaNum > 0) {
      const resultado = pesoNum / (alturaNum * alturaNum);
      setImc(parseFloat(resultado.toFixed(2)));

      if (resultado < 18.5) {
        setMensagem("Abaixo do peso");
      } else if (resultado < 25) {
        setMensagem("Peso normal");
      } else if (resultado < 30) {
        setMensagem("Sobrepeso");
      } else {
        setMensagem("Obesidade");
      }
    } else {
      setMensagem("Digite valores válidos");
      setImc(null);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Calculadora de IMC</Text>

<TextInput
        style={styles.input}
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
      />
      <TextInput
        style={styles.input}
        placeholder="Peso (kg)"
        keyboardType="numeric"
        value={peso}
        onChangeText={setPeso}
      />
      <TextInput
        style={styles.input}
        placeholder="Altura (m)"
        keyboardType="numeric"
        value={altura}
        onChangeText={setAltura}
      />
      <Botao title="Calcular IMC" onPress={calcularIMC} />
      {imc !== null && (
              <Text style={styles.resultado}>{nome}, seu IMC é: {imc}</Text>
            )}
            <Text style={styles.mensagem}>{mensagem}</Text>
          </View>
        );
      }

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  titulo: {
    fontSize: 22,
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 15,
    borderRadius: 5,
    width: "50%",
    alignContent: "center",
    alignSelf: "center",
  },
  buttonContainer: {
    backgroundColor: "#007AFF",
    padding: 10,
    borderRadius: 5,
    width: "50%",
    alignContent: "center",
    alignSelf: "center",
    marginBottom: 15,
  },
  botao: {
    color: "#fff",
    textAlign: "center",
    fontSize: 16,
  },
  resultado: {
    marginTop: 20,
    fontSize: 18,
    textAlign: "center",
    width: "50%",
    alignContent: "center",
    alignSelf: "center",
  },
  mensagem: {
    marginTop: 10,
    fontSize: 20,
    textAlign: "center",
  },
});