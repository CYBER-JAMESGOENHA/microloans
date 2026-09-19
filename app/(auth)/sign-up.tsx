import React from 'react'
import { Text, View } from 'react-native'

import { Link } from 'expo-router'

const SignUp = () => {
  return (
    <View>
      <Text>SignUp</Text>
      <Link href="/(auth)/sign-up">Sign In</Link>
    </View>
  )
}

export default SignUp