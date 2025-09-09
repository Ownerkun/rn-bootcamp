import { View, Text } from "react-native";

const MyBody = () => {
  return (
    <View>
      <Image
        source={{
          uri: "https://fpoimg.com/500x350?text=Preview&bg_color=e6e6e6&text_color=8F8F8",
        }}
        style={{ width: 300, height: 350 }}
      />
      <TextInput type="text" placeholder="Username" style={styles.input} />
      <TextInput type="password" placeholder="Password" style={styles.input} />
      <ScrollView style={styles.scrollView}>
        <Text style={styles.text}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex ea commodo consequat. Duis aute irure dolor in
          reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
          pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
          culpa qui officia deserunt mollit anim id est laborum.
        </Text>
      </ScrollView>
      <Button title="Submit" onPress={() => Alert.alert("Hello World")} />
    </View>
  );
};

const styles = StyleSheet.create({
  input: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
    width: 200,
    borderRadius: 16,
    borderColor: "#cccccc",
  },
  scrollView: {
    marginHorizontal: 20,
    maxHeight: 100,
  },
  text: {
    margin: 10,
    fontSize: 16,
    padding: 12,
  },
});

export default MyBody;
