// App.tsx
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import "react-native-get-random-values";
import Accueil from "./screens/Accueil";
import BoutonCommencer from "./components/mes/BoutonCommencer";
import Connexion from "./screens/Connexion";
import ListeEtudiants from "./screens/ListeEtudiants";
import AddStudent from "./screens/AjouterEtudiant";
import DetailsEtudiant from "./screens/DetailsEtudiant";
import { RealmProvider } from "@realm/react";
import Details from "./screens/DetailsEtudiant";
import { Student } from "./database/schemas/Student";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <RealmProvider schema={[Student]}>
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Accueil">
        
        <Stack.Screen 
          name="Accueil"
          component={Accueil}
        />

        <Stack.Screen 
          name="BoutonCommencer"
          component={BoutonCommencer}
        />

    <Stack.Screen name="Connexion" component={Connexion} />
    
<Stack.Screen name="AjouterEtudiant" component={AddStudent} />
<Stack.Screen name="ListeEtudiants" component={ListeEtudiants} />
<Stack.Screen name="Details" component={Details} />

      </Stack.Navigator>
    </NavigationContainer>
    </RealmProvider>
  );
}
