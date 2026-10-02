import BentoLayout from "@/components/BentoLayout";
import StepsBar from "@/components/StepsBar";
import { HOME_USER } from "@/constants/data";
import "@/global.css";
import { Link, useRouter } from "expo-router";
import { styled } from "nativewind";
import React from "react";
import {
  Pressable,
  ScrollView,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import {
  SafeAreaView as RNSafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView);

export default function App() {
  const router = useRouter();
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  // Same 42% as before: screen minus safe areas minus the p-5 padding (20 + 20)
  const cardHeight = (height - insets.top - insets.bottom - 40) * 0.42;

  return (
    <SafeAreaView className="flex-1 bg-background p-5">
      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="home-user">
          <Text className="home-user-name">Olá, {HOME_USER.name}</Text>
        </View>

        <View className="home-user">
          <Text className="home-user-subtitle">Bem-vindo de volta!</Text>
        </View>

        <View className="home-balance-card" style={{ height: cardHeight }}>
          <Text className="mt-5 font-sans-extrabold text-center text-base text-[#e3e3e3]">
            Limite Máximo de Empréstimo
          </Text>

          <Text className="font-sans-extrabold text-center text-5xl text-[#ffffff]">
            20.000 MZN
          </Text>

          <Text className="-mt-4 font-sans-extrabold text-center text-base text-[#ffffff]">
            Disponível para você
          </Text>

          <Link href="/(auth)/preloan" asChild>
            <Pressable className="mt-8">
              {({ pressed }) => (
                <View
                  className={`h-[70px] flex-row items-center justify-center rounded-[40px] p-4 ${
                    pressed ? "bg-[#BDE600]" : "bg-button"
                  }`}
                >
                  <Text className="text-2xl font-sans-extrabold text-center text-[#455207]">
                    Solicitar Empréstimo aqui
                  </Text>
                </View>
              )}
            </Pressable>
          </Link>
        </View>

        <Text className="mt-6 text-2xl font-sans-extrabold">
          Como solicitar um empréstimo?
        </Text>

        <View className="mt-5">
          <StepsBar
            steps={[
              {
                icon: "business-outline",
                label: "Enviar pedido",
                onPress: () => router.push("/(auth)/submit"),
              },
              {
                icon: "shield-checkmark-outline",
                label: "Análise de requisitos",
                onPress: () => router.push("/(auth)/review"),
              },
              {
                icon: "cash-outline",
                label: "Receber o empréstimo",
                onPress: () => router.push("/(auth)/acess"),
              },
            ]}
          />
        </View>

        <Text className="mt-6 text-2xl font-sans-extrabold">
          O Que Precisa de Saber
        </Text>

        {/* Aumente/diminua o marginTop para afastar do título */}
        <BentoLayout
          style={{ marginTop: 20, marginBottom: 40 }}
          height={240}
          width="100%"
          leftWidthRatio={0.5}
          topRightHeightRatio={0.5}
          gap={12}
          borderRadius={24}
          padding={16}
          onPressLeft={() => router.push("/(auth)/Subscriptions")}
          leftStyle={{ backgroundColor: "#f0e8ce" }}
          left={
            <>
              <Text className="font-sans-extrabold text-xl text-black">
                Dicas para aprovação
              </Text>
              <Text className="mt-2 text-black">
                Saiba como aumentar as chances do seu empréstimo.
              </Text>
              
            </>
          }
          onPressTopRight={() => router.push("/(auth)/insights")}
          onPressBottomRight={() => router.push("/(auth)/Subscriptions")}
          topRight={
            <Text className="font-sans-extrabold text-lg">Taxas e prazos</Text>
          }
          bottomRight={
            <Text className="font-sans-extrabold text-lg">Suporte</Text>
          }
        />
      </ScrollView>
    </SafeAreaView>
  );
}