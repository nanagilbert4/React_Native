import { Text, View, StyleSheet, Image,TouchableOpacity,ImageBackground,Dimensions,TextInput } from "react-native";
import backgroundImg from '@/assets/images/background.png';
import lightImg from '@/assets/images/light.png';
import { useRouter } from "expo-router";
import { FullWindowOverlay } from "react-native-screens";
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native';
import  Animated,{FadeIn,FadeInUp,FadeOut,FadeInDown} from "react-native-reanimated";



export default function SignUpScreen() {
  const router = useRouter();

return (
    // <StatusBar style="light" /> 
    <View style={styles.container}> 
      <ImageBackground source={backgroundImg} resizeMode='cover'style={styles.background}>
        <View style={styles.lightContainer}>
          <Animated.Image entering={FadeInUp.delay(400).duration(1000).springify()} source={lightImg} style={styles.lightOne} />
          <Animated.Image entering={FadeInUp.delay(700).duration(1000).springify()} source={lightImg} style={styles.lighttwo} />
        </View>
        <Animated.Text entering={FadeInUp.duration(1000).springify()} style={styles.loginText}>Sign Up</Animated.Text>

        {/* form */}
        <View style={styles.formContainer}>
        {/* title */}
          <Animated.View entering={FadeInDown.duration(1000).springify()} style={styles.form}>
            <TextInput placeholder='Email' placeholderTextColor={'gray'}></TextInput>
          </Animated.View >
          <Animated.View entering={FadeInDown.duration(1000).springify()} style={styles.form}>
            <TextInput placeholder='Username' placeholderTextColor={'gray'}></TextInput>
          </Animated.View >
          <Animated.View entering={FadeInDown.delay(400).duration(1000).springify()} style={styles.form}>
            <TextInput placeholder='Password' placeholderTextColor={'gray'} secureTextEntry></TextInput>
          </Animated.View>
          <Animated.View entering={FadeInDown.delay(800).duration(1000).springify()} style={styles.buttonContainer}> 
            <TouchableOpacity style={styles.loginButton}>
              <Text style={styles.buttonText}>Sign Up</Text>
            </TouchableOpacity>
          </Animated.View>
          <Animated.View entering={FadeInDown.delay(1200).duration(1000).springify()} style={styles.signUpContainer}>
            <Text>Already have an account? </Text>
            <TouchableOpacity onPress={() => router.push('/')}>
              <Text style={styles.signUpText}>
                Sign In
              </Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
      </ImageBackground>
    </View>
);
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column'
  },
  status: {
    color: 'white'
  },
  background: {
    flex: 1,
    resizeMode: 'cover',
    width: '100%',        // full width
    height: '100%',  // half screen height
    justifyContent: 'center',
  },
  lightContainer: {
    justifyContent: 'center',
    alignItems: 'flex-start',
    height: 300,  
    flexDirection: 'row',
    justifyContent: 'space-around'
  },
  lightOne: {
    width: 95,     // fixed width
    height: 225,    // fixed height
  },
  lighttwo: {
    width: 65,     // fixed width
    height: 160,    // fixed height
  },
  formContainer: {
    flex: 1, 
    width: '100%',            // w-full
    alignItems: 'center',       // items-center
    color: '#fff',              // text-white (for Text)
    paddingTop: 20,
    gap: 16, 
    marginTop: 130,        // extra push down
    // backgroundColor:'red'
  },
    loginText: {
    color: 'white',
    fontWeight: 'bold',
    letterSpacing: 2,
    fontSize: 48,
    textAlign: 'center',
  },
  form: {
    backgroundColor: 'rgba(0,0,0,0.05)',  // bg-black/5
    padding: 20,                           // p-5
    borderRadius: 24,                      // rounded-2xl
    width: '100%',                          // w-full
  },                    // space-y-4 (if using RN 0.71+), or manually add marginBottom
  buttonContainer: {
    width: '100%',                          // w-full
  }, 
  loginButton: {
    width: '30%',
    backgroundColor: '#38bdf8',
    padding: 12,
    borderRadius: 16,
    marginBottom: 12,
    marginLeft: 150,
  }, 
  buttonText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#ffffff',
    textAlign: 'center',
  },
  signUpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  signUpText: {
    color: '#0284c7'
  }                  
});


