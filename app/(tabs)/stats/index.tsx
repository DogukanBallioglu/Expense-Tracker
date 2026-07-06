import { StyleSheet, Text, View } from "react-native";

export default function StatsScreen() {
    return (
        <View style={style.container}>
            <Text>This is stats screen.</Text>
        </View>
    )
}


const style = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
})