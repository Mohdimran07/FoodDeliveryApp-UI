import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

const handleContinue = () => {
  // Navigate to Profile Setup
  navigation.navigate("ProfileSetup");
};

export default function WelcomeScreen({ navigation }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const navigation = useNavigation();

  const handleNameChange = (text) => setName(text);
  const handleEmailChange = (text) => setEmail(text);
  const handlePhoneChange = (text) => setPhone(text);

  return (
    <View style={styles.container}>
      <View style={styles.welcome}>
        <Text style={styles.welcomeText}>Welcome to our app!</Text>
      </View>
      <View style={styles.inputContainer}>
        <View style={styles.inputRow}>
          <Text style={styles.label}>Name</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={handleNameChange}
          />
        </View>
        <View style={styles.inputRow}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={handleEmailChange}
          />
        </View>
        <View style={styles.inputRow}>
          <Text style={styles.label}>Phone</Text>
          <TextInput
            style={styles.input}
            value={phone}
            onChangeText={handlePhoneChange}
          />
        </View>
      </View>
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.button}
          onPress={handleContinue}
        >
          <Text style={styles.buttonText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  welcome: {
    alignItems: "center",
    justifyContent: "center",
    padding: 30,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: "bold",
  },
  inputContainer: {
    padding: 20,
    alignItems: "center",
  },
  inputRow: {
    alignItems: "center",
    padding: 10,
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
  },
  input: {
    width: "80%",
    height: 40,
    borderWidth: 1,
    borderRadius: 5,
    padding: 5,
  },
  buttonContainer: {
    padding: 20,
    alignItems: "center",
  },
  button: {
    width: "80%",
    height: 40,
    backgroundColor: "green",
    borderRadius: 5,
    padding: 5,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "bold",
  },
});