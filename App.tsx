import { Alert, Text, TouchableOpacity, View } from "react-native";
import * as React from "react";
import * as LocalAuthentication from "expo-local-authentication";

import { styles } from "./styles";

export default function App() {
  const [isAuthenticatied, setIsAuthenticated] = React.useState(false);

  async function verifyAvailableAuthentication() {
    const compatible = await LocalAuthentication.hasHardwareAsync();

    console.log("Compatível com autenticação biométrica: ", compatible);

    const types = await LocalAuthentication.supportedAuthenticationTypesAsync();

    console.log(
      "Tipos de autenticação disponíveis: ",
      types.map((type) => LocalAuthentication.AuthenticationType[type]),
    );
  }

  async function handleAuthentication() {
    const isBiometricEnrolled = await LocalAuthentication.isEnrolledAsync();

    if (!isBiometricEnrolled) {
      Alert.alert("Atenção", "Nenhuma biometria cadastrada");
      return;
    }

    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: "Login com biometria",
      fallbackLabel: "Biometria não reconhecida",
    });

    setIsAuthenticated(result.success);
  }

  React.useEffect(() => {
    verifyAvailableAuthentication();
  }, []);

  return (
    <View style={styles.container}>
      <Text>Usuário autenticado: {isAuthenticatied ? "Sim" : "Não"}</Text>

      <TouchableOpacity onPress={handleAuthentication} style={styles.button}>
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>
    </View>
  );
}
