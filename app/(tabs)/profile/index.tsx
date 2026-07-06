import { StyleSheet, Text, View } from "react-native";

export default function ProfileScreen() {
    return (
        <View style={style.container}>
            <Text>This is profile screen.</Text>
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
