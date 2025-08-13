import { View, Text, StyleSheet,SafeAreaView,Appearance } from "react-native";
import { Fontisto } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { Colors } from '@/constants/Colors';
import MapView, { Marker } from 'react-native-maps';



export default function ContactScreen() {
  const colorScheme = Appearance.getColorScheme()
  const theme = colorScheme === "dark" ? Colors.dark : Colors.light;
  const imgColor = colorScheme === 'dark' ? 'papayawhip' : '#333';
  const styles = createStyles(theme,colorScheme)
  const latitude = 42.2959; // Shrewsbury, MA
  const longitude = -71.7136;
  

  return (
    <SafeAreaView style={styles.container}>
      {/* <View style={styles.imgContainer}>
        <Fontisto>
          name="coffeescript"
          size={250}
          color={imgColor}
        </Fontisto>
      </View> */}

      <View style={styles.mapContainer}>
        <MapView
          style={styles.map}
          initialRegion={{
            latitude,
            longitude,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }}
        >
          <Marker
            coordinate={{ latitude, longitude }}
            title="Coffee Shop"
            description="555 Coffee Lane, Shrewsbury, MA"
          />
        </MapView>
      </View>

      <View style={styles.textContainer}>
        <Text style={styles.title}>Coffee Shop</Text>
        <View style={styles.textView}>
          <Text style={styles.text}>
            <Text>555 Coffee Lane</Text>{'\n'}
            <Text>Shrewsbury, MA  55555-1234</Text>
          </Text>
        </View>

        <View style={styles.textView}>
          <Text style={styles.text}>Phone:{'\n'}
            <Link href="tel:5555555555" style={styles.link}>555-555-5555</Link>{'\n'}
            or{' '}
            <Link href="sms:5555555555" style={styles.link}>Click Here to Text!</Link>
          </Text>
        </View>

        <View style={styles.textView}>
          <Text style={styles.text}>Hours:{'\n'}
            <Text>Open 6am to 4pm daily.</Text>{'\n'}
          </Text>
        </View>

      </View>

    </SafeAreaView>
  )

}



function createStyles(theme, colorScheme) {
  return StyleSheet.create({
    container: {
      backgroundColor: theme.background,
      paddingTop: 0,
      flexGrow: 1
    },
    imgContainer: {
      backgroundColor: colorScheme === 'dark' ? '#353636' : '#D0D0D0',
      height: 250,
    },
    title: {
      color: theme.text,
      fontSize: 24,
      fontWeight: 'bold',
      lineHeight: 32,
      marginBottom: 10,
    },
    textView: {
      marginBottom: 10,
    },
    text: {
      color: theme.text,
      fontSize: 16,
      lineHeight: 24,
    },
    link: {
      textDecorationLine: 'underline',
    },
    mapContainer: {
      height: 300,
      width: '100%',
      marginTop: 10,
    },
    map: {
      flex: 1,
    }
  })


 
}
