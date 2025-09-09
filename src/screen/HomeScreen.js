import { View, StyleSheet, Text, Button, TouchableOpacity } from "react-native";
import { useState } from "react";
import { MyHeader } from "../component/MyHeader";
import { Summary } from "../component/Summary";

export const HomeScreen = () => {
  const [data, setData] = useState(0);

  return (
    <View style={styles.container}>
      <MyHeader />
      <View style={styles.body}>
        <Text style={styles.bodyText}>Item quantity is: {data}</Text>
      </View>
      <View style={styles.bodyButton}>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => setData(data + 1)}
        >
          <Text style={styles.textButton}>Add Item</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.removeButton}
          onPress={() => setData(data - 1)}
        >
          <Text style={styles.textButton}>Remove Item</Text>
        </TouchableOpacity>
      </View>

      <Summary proptdata={data} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  body: {
    flex: 1,
    padding: 50,
    alignItems: "center",
    justifyContent: "center",
  },
  bodyButton: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "flex-start",
  },
  bodyText: {
    margin: 10,
    fontSize: 18,
    padding: 12,
  },
  addButton: {
    backgroundColor: "#4CAF50",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "center",
  },
  removeButton: {
    backgroundColor: "#e66969ff",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "center",
  },
  textButton: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
});

export default HomeScreen;
