import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  StyleSheet,
  Alert,
  ScrollView,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";

export default function App() {

  const [name, setName] = useState("");
  const [purchase, setPurchase] = useState("");
  const [sale, setSale] = useState("");
  const [stock, setStock] = useState("");
  const [search, setSearch] = useState("");

  const [items, setItems] = useState([]);

  // LOAD DATA

  useEffect(() => {
    loadData();
  }, []);

  // AUTO SAVE

  useEffect(() => {
    saveData(items);
  }, [items]);

  // SAVE DATA

  const saveData = async (data) => {
    try {
      await AsyncStorage.setItem(
        "items",
        JSON.stringify(data)
      );
    } catch (e) {
      console.log(e);
    }
  };

  // LOAD DATA

  const loadData = async () => {
    try {
      const data =
        await AsyncStorage.getItem("items");

      if (data) {
        setItems(JSON.parse(data));
      }
    } catch (e) {
      console.log(e);
    }
  };

  // ADD PRODUCT

  const addItem = () => {

    if (!name) {
      Alert.alert(
        "Error",
        "Product Name Required"
      );
      return;
    }

    const newItem = {
      id: Date.now().toString(),
      name,
      purchase,
      sale,
      stock,
    };

    setItems([newItem, ...items]);

    setName("");
    setPurchase("");
    setSale("");
    setStock("");

    Alert.alert(
      "Success",
      "Product Added"
    );
  };

  // SELL PRODUCT

  const sellItem = (id) => {

    const updated = items.map(
      (item) => {

        if (item.id === id) {

          let qty =
            Number(item.stock);

          if (qty > 0) {
            qty = qty - 1;
          }

          return {
            ...item,
            stock: qty.toString(),
          };
        }

        return item;
      }
    );

    setItems(updated);
  };

  // DELETE PRODUCT

  const deleteItem = (id) => {

    const filtered =
      items.filter(
        (item) => item.id !== id
      );

    setItems(filtered);
  };

  // SEARCH FILTER

  const filteredItems =
    items.filter((item) =>
      item.name
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  return (

    <ScrollView style={styles.container}>

      <Text style={styles.title}>
        Offline POS App
      </Text>

      {/* SEARCH */}

      <TextInput
        placeholder="Search Product"
        value={search}
        onChangeText={setSearch}
        style={styles.input}
      />

      {/* PRODUCT NAME */}

      <TextInput
        placeholder="Product Name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

      {/* PURCHASE */}

      <TextInput
        placeholder="Purchase Price"
        value={purchase}
        onChangeText={setPurchase}
        keyboardType="numeric"
        style={styles.input}
      />

      {/* SALE */}

      <TextInput
        placeholder="Sale Price"
        value={sale}
        onChangeText={setSale}
        keyboardType="numeric"
        style={styles.input}
      />

      {/* STOCK */}

      <TextInput
        placeholder="Stock Quantity"
        value={stock}
        onChangeText={setStock}
        keyboardType="numeric"
        style={styles.input}
      />

      {/* BUTTON */}

      <Button
        title="Add Product"
        onPress={addItem}
      />

      {/* PRODUCT LIST */}

      <FlatList
        data={filteredItems}
        scrollEnabled={false}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (

          <View style={styles.item}>

            <Text style={styles.productName}>
              {item.name}
            </Text>

            <Text>
              Buy: {item.purchase}
            </Text>

            <Text>
              Sell: {item.sale}
            </Text>

            <Text>
              Stock: {item.stock}
            </Text>

            <View style={styles.buttonGap}>

              <Button
                title="Sell -1"
                onPress={() =>
                  sellItem(item.id)
                }
              />

            </View>

            <View style={styles.buttonGap}>

              <Button
                title="Delete"
                onPress={() =>
                  deleteItem(item.id)
                }
              />

            </View>

          </View>
        )}
      />

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 15,
    marginTop: 40,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 15,
  },

  input: {
    borderWidth: 1,
    borderColor: "#999",
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
  },

  item: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 10,
    borderRadius: 5,
    marginTop: 10,
  },

  productName: {
    fontSize: 18,
    fontWeight: "bold",
  },

  buttonGap: {
    marginTop: 5,
  },

});