import { Text, View, StyleSheet, ImageBackground, TouchableOpacity, Dimensions } from "react-native";
import { useRouter } from "expo-router";
import { Colors } from "../constants/Colors";
import { StatusBar } from "expo-status-bar";

const { width } = Dimensions.get('window');

export default function Index() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <ImageBackground 
        source={{ uri: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1000&auto=format&fit=crop' }}
        style={styles.heroImage}
      >
        <View style={styles.overlay}>
          <View style={styles.content}>
            <Text style={styles.welcomeText}>Welcome to</Text>
            <Text style={styles.brandName}>Aroma Cafe</Text>
            <Text style={styles.tagline}>Freshly brewed coffee just for you.</Text>
            
            <TouchableOpacity 
              style={styles.button}
              onPress={() => router.push("/menu")}
            >
              <Text style={styles.buttonText}>Order Now</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  heroImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    padding: 20,
  },
  welcomeText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '300',
  },
  brandName: {
    color: '#fff',
    fontSize: 48,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  tagline: {
    color: '#ddd',
    fontSize: 18,
    marginBottom: 40,
    textAlign: 'center',
  },
  button: {
    backgroundColor: Colors.secondary,
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 30,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  buttonText: {
    color: Colors.text,
    fontSize: 18,
    fontWeight: 'bold',
  },
});
