// components/FormSimple.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";

type FormValues = {
  fullName: string;
  email: string;
  password: string;
  phone: string;
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^\+?[0-9\s\-]{7,15}$/;

export default function FormSimple() {
  const [values, setValues] = useState<FormValues>({
    fullName: "",
    email: "",
    password: "",
    phone: "",
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>(
    {}
  );
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (key: keyof FormValues, val: string) => {
    setValues((v) => ({ ...v, [key]: val }));
    setErrors((e) => ({ ...e, [key]: undefined })); // clear error on change
  };

  const validate = (): boolean => {
    const newErrors: typeof errors = {};

    if (!values.fullName.trim()) newErrors.fullName = "Nom requis";
    else if (values.fullName.trim().length < 2)
      newErrors.fullName = "Nom trop court";

    if (!values.email.trim()) newErrors.email = "Email requis";
    else if (!emailRegex.test(values.email.trim()))
      newErrors.email = "Email invalide";

    if (!values.password) newErrors.password = "Mot de passe requis";
    else if (values.password.length < 6)
      newErrors.password = "Minimum 6 caractères";

    if (values.phone && !phoneRegex.test(values.phone.trim()))
      newErrors.phone = "Téléphone invalide";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const onSubmit = async () => {
    if (submitting) return;
    if (!validate()) return;

    setSubmitting(true);
    try {
      // Simule un appel réseau ou traitement
      await new Promise((r) => setTimeout(r, 700));

      // Ici tu as accès aux valeurs valides
      Alert.alert("Succès", `Formulaire envoyé\n\n${JSON.stringify(values, null, 2)}`);
      // Réinitialiser si voulu
      // setValues({ fullName: "", email: "", password: "", phone: "" });
    } catch (err) {
      Alert.alert("Erreur", "Impossible d'envoyer le formulaire");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Formulaire</Text>

        <View style={styles.field}>
          <Text style={styles.label}>Nom complet</Text>
          <TextInput
            placeholder="Jean Dupont"
            value={values.fullName}
            onChangeText={(t) => handleChange("fullName", t)}
            style={[styles.input, errors.fullName && styles.inputError]}
            returnKeyType="next"
          />
          {errors.fullName ? <Text style={styles.errText}>{errors.fullName}</Text> : null}
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            placeholder="email@example.com"
            value={values.email}
            onChangeText={(t) => handleChange("email", t)}
            keyboardType="email-address"
            autoCapitalize="none"
            style={[styles.input, errors.email && styles.inputError]}
            returnKeyType="next"
          />
          {errors.email ? <Text style={styles.errText}>{errors.email}</Text> : null}
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Mot de passe</Text>
          <TextInput
            placeholder="•••••••"
            value={values.password}
            onChangeText={(t) => handleChange("password", t)}
            secureTextEntry
            style={[styles.input, errors.password && styles.inputError]}
            returnKeyType="next"
          />
          {errors.password ? <Text style={styles.errText}>{errors.password}</Text> : null}
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Téléphone (optionnel)</Text>
          <TextInput
            placeholder="+226 70 00 00 00"
            value={values.phone}
            onChangeText={(t) => handleChange("phone", t)}
            keyboardType="phone-pad"
            style={[styles.input, errors.phone && styles.inputError]}
            returnKeyType="done"
          />
          {errors.phone ? <Text style={styles.errText}>{errors.phone}</Text> : null}
        </View>

        <TouchableOpacity
          onPress={onSubmit}
          style={[styles.button, submitting && styles.buttonDisabled]}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>{submitting ? "Envoi..." : "Envoyer"}</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingTop: 30,
    backgroundColor: "#f7f7f8",
    flexGrow: 1,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 18,
    textAlign: "center",
  },
  field: {
    marginBottom: 14,
  },
  label: {
    marginBottom: 6,
    fontSize: 14,
    color: "#222",
  },
  input: {
    backgroundColor: "#fff",
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e4e4e7",
    fontSize: 15,
  },
  inputError: {
    borderColor: "#e03b3b",
  },
  errText: {
    marginTop: 6,
    color: "#b91c1c",
    fontSize: 13,
  },
  button: {
    marginTop: 8,
    backgroundColor: "#0f766e",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});
