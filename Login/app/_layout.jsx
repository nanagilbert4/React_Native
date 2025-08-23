import { Stack } from "expo-router";

export default function RootLayout() {
  return (
  <Stack 
    screenOptions={{
      headerStyle: {
        backgroundColor: '#ff8c00'
      },
      headerTintColor: '#fff',
      headerTitleStyle: {
        fontSize: 20, 
        fontWeight: 'bold'
      },
      headerShown: false,
      // contentStyle: {
      //   paddingHorizontal: 10, 
      //   paddingTop: 10, 
      //   backgroundColor: '#fff'
      // }
    }}>
      <Stack.Screen name='index' options={{title: 'Login'}}/>
      <Stack.Screen name='signup' options={{Title: 'SignUp'}} />
      <Stack.Screen name="+not-found" options={{ title: "Oops!"}}/>
    </Stack>
  );
}


