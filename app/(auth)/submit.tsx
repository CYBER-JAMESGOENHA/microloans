import { styled } from "nativewind";
import React from 'react';
import { Text } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
const SafeAreaView = styled (RNSafeAreaView);

const submit = () => {
  return (
    <SafeAreaView className="flex-1 bg-background p-5">
      <Text> Submit an application</Text>
    </SafeAreaView>
  )
}



export default submit