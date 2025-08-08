import { View, Text, StyleSheet, ImageBackground } from "react-native";
import React from "react";

const explore = () => {
  return (
    <View>
      <Text style={styles.text}>Open 10am to 10pm</Text>
    </View>
  );
};

export default explore;

const styles = StyleSheet.create({
  text: {
    color: "white",
    fontSize: 42,
    fontWeight: "bold",
    textAlign: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
});
