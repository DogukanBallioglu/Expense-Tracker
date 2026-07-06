import { StyleSheet, Text, View } from "react-native";

type BalanceCardProps = {
    balance: number;
    income: number;
    expense: number;
};

export default function BalanceCard({
    balance,
    income,
    expense,
}: BalanceCardProps) {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Current Balance</Text>

            <Text style={styles.balance}>₺{balance}</Text>

            <View style={styles.row}>
                <View style={styles.item}>
                    <Text style={styles.label}>Income</Text>
                    <Text style={styles.income}>₺{income}</Text>
                </View>

                <View style={styles.item}>
                    <Text style={styles.label}>Expense</Text>
                    <Text style={styles.expense}>₺{expense}</Text>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: "#3B82F6",
        borderRadius: 20,
        padding: 20,
        margin: 20,
    },

    title: {
        color: "white",
        fontSize: 16,
    },

    balance: {
        color: "white",
        fontSize: 32,
        fontWeight: "bold",
        marginVertical: 15,
    },

    row: {
        flexDirection: "row",
        justifyContent: "space-between",
    },

    item: {
        alignItems: "center",
    },

    label: {
        color: "#ddd",
        fontSize: 14,
    },

    income: {
        color: "#7CFC8A",
        fontSize: 18,
        fontWeight: "600",
    },

    expense: {
        color: "#FFB3B3",
        fontSize: 18,
        fontWeight: "600",
    },
});