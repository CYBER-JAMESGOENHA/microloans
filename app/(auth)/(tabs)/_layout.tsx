import { tabs } from "@/constants/data";
import { components } from "@/constants/theme";
import { clsx } from "clsx";
import { Tabs } from "expo-router";
import React from "react";
import { Image, ImageSourcePropType, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const tabBar = components.tabBar;

type TabIconType = React.ElementType | ImageSourcePropType;

const TabIcon = ({
    focused,
    icon,
}: {
    focused: boolean;
    icon: TabIconType;
}) => {
    if (
        typeof icon === "number" ||
        (typeof icon === "object" && icon !== null && "uri" in icon)
    ) {
        return (
            <View className="tabs-icon">
                <View className={clsx("tabs-pill", focused && "tabs-active")}>
                    <Image
                        source={icon as ImageSourcePropType}
                        style={{
                            width: 24,
                            height: 24,
                            tintColor: focused ? "#212703" : "#A0A6AC",
                        }}
                    />
                </View>
            </View>
        );
    }

  const Icon = icon as React.ElementType;

return (
    <View className="tabs-icon">
        <View className={clsx("tabs-pill", focused && "tabs-active")}>
            <Icon
                width={24}
                height={24}
                color={focused ? "#212703" : "#A0A6AC"}
            />
        </View>
    </View>
);
};

const TabLayout = () => {
    const insets = useSafeAreaInsets();

    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarShowLabel: true,
                    tabBarActiveTintColor: "#212703",
                    tabBarInactiveTintColor: "#A0A6AC",
                tabBarStyle: {
                    position: "absolute",
                    bottom: Math.max(insets.bottom, tabBar.horizontalInset),
                    height: tabBar.height,
                    marginHorizontal: tabBar.horizontalInset,
                    borderRadius: tabBar.radius,
                    backgroundColor: "#fff9e3",
                    borderTopWidth: 0,
                    elevation: 0,
                },
                tabBarItemStyle: {
                    paddingVertical: tabBar.height / 2 - tabBar.iconFrame / 1.6,
                },
                tabBarIconStyle: {
                    width: tabBar.iconFrame,
                    height: tabBar.iconFrame,
                    alignItems: "center",
                },
            }}
        >
            {tabs.map((tab) => (
                <Tabs.Screen
                    key={tab.name}
                    name={tab.name}
                    options={{
                        title: tab.title,
                        tabBarIcon: ({ focused }) => (
                            <TabIcon focused={focused} icon={tab.icon} />
                        ),
                    }}
                />
            ))}
        </Tabs>
    );
};

export default TabLayout;