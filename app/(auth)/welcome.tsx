import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  useColorScheme,
  SafeAreaView,
  ActivityIndicator,
  Alert,
  Platform,
  ImageBackground,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Colors, Spacing, BorderRadius } from "../../constants/Colors";
// import {
//   GoogleSignin,
//   statusCodes,
// } from "@react-native-google-signin/google-signin";
import {
  GoogleAuthProvider,
  signInWithCredential,
  OAuthProvider,
} from "firebase/auth";
import { auth } from "../../services/firebaseConfig";
import { useAuthStore } from "../../store/authStore";
import * as AppleAuthentication from "expo-apple-authentication";
import { SocialIcon } from "../../components/SocialIcon";

export default function WelcomeScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];
  const [isLoading, setIsLoading] = useState(false);
  const { setToken, setUser } = useAuthStore();

  // React.useEffect(() => {
  //   GoogleSignin.configure({
  //     // webClientId: "YOUR_WEB_CLIENT_ID_FROM_FIREBASE_CONSOLE",
  //   });
  // }, []);

  const onGoogleButtonPress = async () => {
    // try {
    //   setIsLoading(true);
    //   await GoogleSignin.hasPlayServices({
    //     showPlayServicesUpdateDialog: true,
    //   });
    //   const signInResult = await GoogleSignin.signIn();
    //   let idToken = signInResult.data?.idToken;
    //   if (!idToken) {
    //     throw new Error("No ID token found");
    //   }
    //   const googleCredential = GoogleAuthProvider.credential(idToken);
    //   const userCredential = await signInWithCredential(auth, googleCredential);
    //   handleAuthSuccess(userCredential.user);
    // } catch (error: any) {
    //   if (error.code === statusCodes.SIGN_IN_CANCELLED) {
    //     // user cancelled
    //   } else if (error.code === statusCodes.IN_PROGRESS) {
    //     // in progress
    //   } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
    //     Alert.alert("Error", "Google Play Services not available");
    //   } else {
    //     console.error(error);
    //     Alert.alert("Error", "Google Sign-In failed: " + error.message);
    //   }
    // } finally {
    //   setIsLoading(false);
    // }
  };

  const onAppleButtonPress = async () => {
    try {
      setIsLoading(true);

      // Check if Apple Authentication is available
      const isAvailable = await AppleAuthentication.isAvailableAsync();
      if (!isAvailable) {
        Alert.alert("Error", "Apple Sign-In is not available on this device");
        return;
      }

      const credential = await AppleAuthentication.signInAsync({
        requestedScopes: [
          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
          AppleAuthentication.AppleAuthenticationScope.EMAIL,
        ],
      });

      const { identityToken } = credential;
      if (!identityToken) {
        throw new Error("No identity token found");
      }

      const provider = new OAuthProvider("apple.com");
      const firebaseCredential = provider.credential({
        idToken: identityToken,
      });

      const userCredential = await signInWithCredential(
        auth,
        firebaseCredential
      );
      handleAuthSuccess(userCredential.user);
    } catch (error: any) {
      if (error.code === "ERR_CANCELED") {
        // user cancelled
      } else {
        console.error("Apple Sign-In Error:", error);
        const errorMessage = error.message || "Unknown error occurred";
        Alert.alert("Error", `Apple Sign-In failed: ${errorMessage}`);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleAuthSuccess = (firebaseUser: any) => {
    const user = {
      id: firebaseUser.uid,
      email: firebaseUser.email || "",
      plan: "free",
      tone_preference: "casual",
      language: "en",
    };
    setUser(user);
    router.replace("/(tabs)");
  };

  return (
    <View style={styles.container}>
      <ImageBackground
        source={require("../../assets/image.png")}
        style={styles.backgroundImage}
        resizeMode="cover"
      >
        <LinearGradient
          colors={["transparent", "rgba(0,0,0,1)"]}
          style={styles.gradientOverlay}
        >
          <SafeAreaView style={styles.safeArea}>
            <View style={styles.content}>
              <View style={styles.spacer} />

              {/* Logo and App Name */}
              <View style={styles.logoSelection}>
                <View style={styles.logoContainer}>
                  <Image
                    source={require("../../assets/icon-app-blank-welcome.png")}
                    style={styles.logoImage}
                    resizeMode="contain"
                  />
                  <Text style={[styles.appName, { color: "#fff" }]}>ocio</Text>
                </View>
                <Text style={[styles.tagline, { color: "#fff" }]}>
                  Generate Social Media posts with AI
                </Text>
              </View>

              {/* Buttons */}
              <View style={styles.buttonContainer}>
                {/* Google Button */}
                <TouchableOpacity
                  style={[
                    styles.authButton,
                    {
                      backgroundColor: colors.card,
                      borderColor: colors.border,
                      borderWidth: 1,
                    },
                  ]}
                  onPress={onGoogleButtonPress}
                  disabled={isLoading}
                >
                  <SocialIcon platform="google" size={32} />
                </TouchableOpacity>

                {/* Apple Button */}
                {Platform.OS === "ios" && (
                  <TouchableOpacity
                    style={[
                      styles.authButton,
                      { backgroundColor: colors.text },
                    ]}
                    onPress={onAppleButtonPress}
                    disabled={isLoading}
                  >
                    <SocialIcon
                      platform="apple"
                      size={32}
                      color={colors.background}
                    />
                  </TouchableOpacity>
                )}
              </View>

              {isLoading && (
                <ActivityIndicator
                  style={{ marginTop: 20 }}
                  color={colors.primary}
                />
              )}
            </View>
          </SafeAreaView>
        </LinearGradient>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundImage: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  gradientOverlay: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xl * 2,
    justifyContent: "flex-end",
    alignItems: "center",
  },
  spacer: {
    flex: 1,
  },
  logoSelection: {
    alignItems: "center",
    marginBottom: Spacing.xl,
    gap: Spacing.sm,
  },
  logoContainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 0,
  },
  logoImage: {
    width: 80,
    height: 100,
    gap: 0,
  },
  appName: {
    fontSize: 64,
    fontWeight: "bold",
    color: "#FFFFFF",
    gap: 0,
    top: 15,
  },
  tagline: {
    fontSize: 20,
    marginTop: Spacing.sm,
    opacity: 0.8,
    fontWeight: "600",
  },
  buttonContainer: {
    flexDirection: "row",
    gap: Spacing.lg,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
  },
  authButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
});
