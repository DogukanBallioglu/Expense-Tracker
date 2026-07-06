import BalanceCard from "@/components/BalanceCard"
import { StyleSheet, Text, View } from "react-native"

export default function HomeScreen() {
    return (
        <View style={style.container}>
            <Text>This is home screen.</Text>

            <BalanceCard balance={1000} income={500} expense={200} />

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