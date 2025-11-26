import React from "react";
import { Text, View, ScrollView, StyleSheet } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import Generate from "./src/pages/create.qr.tsx"

const App = () => {
  return (
    <>
      <SafeAreaProvider>
        <ScrollView>
          <View style={styles.body}>
            <Text style={styles.heading}>
              Generate Qr Code
            </Text>
            <Generate />
          </View>
        </ScrollView>
      </SafeAreaProvider>
    </>
  )
}

const styles = StyleSheet.create({
  heading: {
    color: "#196cabff",
    margin: "auto",
    fontSize: 20,
    fontWeight: "900",
    paddingTop: 15
  },
  body: {

  }
})

export default App