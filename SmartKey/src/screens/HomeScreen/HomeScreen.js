import { useFonts, loadAsync } from "expo-font";
import React, { useEffect, useState } from "react";
import { View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { TabBar, Icon } from "@ant-design/react-native";

import AccessLogScreen from "../AccessLogScreen";
import DoorManagerScreen from "../DoorManagerScreen";
import ChangeFaceIdScreen from "../ChangeFaceIdScreen";
import ChangeCardIdScreen from "../ChangeCardIdScreen";
import CustomInput from "../../components/CustomInput";

const HomeScreen = () => {
  const navigation = useNavigation();

  useEffect(() => {
    loadAsync({
      antoutline: require("@ant-design/icons-react-native/fonts/antoutline.ttf"),
    });
  }, []);

  const [selectedTab, setSelectedTab] = useState("Log");
  const onChangeTab = (tabName) => {
    setSelectedTab(tabName);
  };

  const TabBarIcon = ({ iconName, onFocus }) => {
    return (
      <Icon
        name={iconName}
        style={{ fontSize: 20, color: onFocus ? "blue" : "" }}
      />
    );
  };

  const renderContent = (pageText) => {
    switch (pageText) {
      case "Access Log Page":
        return (
          <View
            style={{
              marginTop: 50,
              alignItems: "center",
              backgroundColor: "white",
            }}
          >
            <CustomInput placeholder="Search"></CustomInput>
            <AccessLogScreen></AccessLogScreen>
          </View>
        );

      case "Open/Close doors Page":
        return (
          <View
            style={{
              marginTop: 50,
              alignItems: "center",
              backgroundColor: "white",
            }}
          >
            <CustomInput placeholder="Search"></CustomInput>
            <DoorManagerScreen></DoorManagerScreen>
          </View>
        );

      case "FaceID Change Page":
        return (
          <View
            style={{
              marginTop: 50,
              alignItems: "center",
              backgroundColor: "white",
            }}
          >
            <CustomInput placeholder="Search"></CustomInput>
            <ChangeFaceIdScreen></ChangeFaceIdScreen>
          </View>
        );

      case "CardID Change Page":
        return (
          <View
            style={{
              marginTop: 50,
              alignItems: "center",
              backgroundColor: "white",
            }}
          >
            <CustomInput placeholder="Search"></CustomInput>
            <ChangeCardIdScreen></ChangeCardIdScreen>
          </View>
        );

      default:
        return (
          <View
            style={{
              marginTop: 50,
              alignItems: "center",
              backgroundColor: "white",
            }}
          >
            <CustomInput placeholder="Search"></CustomInput>
            <AccessLogScreen></AccessLogScreen>
          </View>
        );
    }
  };

  const onLogout = async () => {
    await AsyncStorage.removeItem("user");

    navigation.navigate("SignIn");
  };

  return (
    <TabBar
      unselectedTintColor="#949494"
      tintColor="#33A3F4"
      barTintColor="#f5f5f5"
    >
      <TabBar.Item
        title="Log"
        icon={
          <TabBarIcon
            iconName="audit"
            onFocus={selectedTab === "Log" ? true : false}
          />
        }
        selected={selectedTab === "Log"}
        onPress={() => onChangeTab("Log")}
      >
        {renderContent("Access Log Page")}
      </TabBar.Item>

      <TabBar.Item
        icon={
          <TabBarIcon
            iconName="alert"
            onFocus={selectedTab === "Open" ? true : false}
          />
        }
        title="Open"
        badge={2}
        selected={selectedTab === "Open"}
        onPress={() => onChangeTab("Open")}
      >
        {renderContent("Open/Close doors Page")}
      </TabBar.Item>

      <TabBar.Item
        icon={
          <TabBarIcon
            iconName="video-camera"
            onFocus={selectedTab === "FaceID" ? true : false}
          />
        }
        title="FaceID"
        selected={selectedTab === "FaceID"}
        onPress={() => onChangeTab("FaceID")}
      >
        {renderContent("FaceID Change Page")}
      </TabBar.Item>

      <TabBar.Item
        icon={
          <TabBarIcon
            iconName="idcard"
            onFocus={selectedTab === "CardID" ? true : false}
          />
        }
        title="CardID"
        selected={selectedTab === "CardID"}
        onPress={() => onChangeTab("CardID")}
      >
        {renderContent("CardID Change Page")}
      </TabBar.Item>

      <TabBar.Item
        icon={
          <TabBarIcon
            iconName="logout"
            onFocus={selectedTab === "Logout" ? true : false}
          />
        }
        title="Logout"
        selected={selectedTab === "Logout"}
        onPress={() => onLogout()}
      ></TabBar.Item>
    </TabBar>
  );
};

export default HomeScreen;
