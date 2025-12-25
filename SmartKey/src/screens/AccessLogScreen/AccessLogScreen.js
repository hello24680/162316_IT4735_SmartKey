import React, { useState, useEffect } from "react";
import {
  Text,
  View,
  Modal,
  FlatList,
  Pressable,
  StyleSheet,
  SafeAreaView,
} from "react-native";

import moment from "moment";
import { Card } from "@ant-design/react-native";

import { get } from "../../../utils/Api";

const AccessLogScreen = () => {
  const [data, setData] = useState([]);
  const [itemSelected, setItemSelected] = useState({});
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    get("/log").then((res) => {
      //console.log(res.data.length);
      setData(res.data);
    });
  }, []);

  const CardDetails = () => {
    return (
      <SafeAreaView style={styles.centeredView}>
        <Modal
          animationType="fade"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => {
            setModalVisible(!modalVisible);
          }}
        >
          <View style={styles.centeredView}>
            <View style={styles.modalView}>
              <Text style={styles.modalText}>View Log detail</Text>

              <Text style={styles.modalText}>
                Open date:{" "}
                {moment(new Date(itemSelected.open_date)).format("DD/MM/YYYY")}
              </Text>
              <Text style={styles.modalText}>
                Open time: {itemSelected.open_time}
              </Text>
              <Text style={styles.modalText}>
                Open type: {itemSelected.open_type}
              </Text>
              {itemSelected.open_type == "card" && (
                <Text style={styles.modalText}>
                  Card ID: {itemSelected.card_id}
                </Text>
              )}
              <Text
                style={[
                  styles.modalText,
                  { color: itemSelected.status ? "green" : "red" },
                ]}
              >
                Open status: {itemSelected.status ? "Successfully" : "Failed"}
              </Text>

              <Pressable
                style={[styles.button, styles.buttonClose]}
                onPress={() => setModalVisible(!modalVisible)}
              >
                <Text style={styles.textStyle}>Close</Text>
              </Pressable>
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    );
  };

  return (
    <View style={styles.container}>
      <CardDetails></CardDetails>

      <FlatList
        showsVerticalScrollIndicator={false}
        data={data}
        renderItem={({ item }) => (
          <Card style={styles.item}>
            <Card.Header
              title={moment(new Date(item.open_date)).format("DD/MM/YYYY")}
              thumbStyle={{ width: 20, height: 20 }}
              thumb="https://gw.alipayobjects.com/zos/rmsportal/MRhHctKOineMbKAZslML.jpg"
              extra={item.open_time}
            ></Card.Header>
            <Card.Body>
              <Pressable
                style={styles.openText}
                onPress={() => {
                  setModalVisible(true);
                  setItemSelected(item);
                }}
              >
                <Text style={styles.openType}>{item.open_type}</Text>
                <Text
                  style={[
                    styles.openStatus,
                    { color: item.status ? "green" : "red" },
                  ]}
                >
                  {item.status ? "open" : "close"}
                </Text>
              </Pressable>
            </Card.Body>
          </Card>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: 22,
    marginBottom: 122,
  },
  item: {
    width: 300,
    height: 100,
    padding: 10,
    marginTop: 20,
  },
  openText: {
    marginLeft: 16,
    flexDirection: "row",
  },
  openType: {
    fontSize: 18,
  },
  openStatus: {
    fontSize: 18,
    marginLeft: "auto",
    marginRight: 16,
  },
  centeredView: {
    alignItems: "center",
    justifyContent: "center",
  },
  modalView: {
    margin: 20,
    backgroundColor: "white",
    borderRadius: 20,
    padding: 35,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  button: {
    borderRadius: 20,
    padding: 10,
    elevation: 2,
  },
  buttonClose: {
    backgroundColor: "#2196F3",
  },
  textStyle: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
  },
  modalText: {
    marginBottom: 15,
    textAlign: "center",
  },
});

export default AccessLogScreen;
