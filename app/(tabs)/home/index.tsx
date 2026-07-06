import BalanceCard from "@/components/BalanceCard";
import FloatingButton from "@/components/FloatingButton";
import SectionTitle from "@/components/SectionTitle";
import TransactionCard from "@/components/TransactionCard";

import { Expense } from "@/types/Expense";
import { ScrollView, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const expense: Expense = {
    id: "1",
    title: "Burger King",
    amount: 250,
    category: "food",
    type: "expense",
    date: "2025-07-07",
};

export default function HomeScreen() {
    return (
        <SafeAreaView style={styles.container}>
            <ScrollView
                showsVerticalScrollIndicator={false}
            >
                <Text style={styles.greeting}>
                    Good Morning 👋
                </Text>

                <BalanceCard
                    balance={12350}
                    income={15000}
                    expense={2650}
                />

                <SectionTitle
                    title="Recent Transactions"
                    actionText="See All"
                    onPress={() => console.log("See All")}
                />

                <TransactionCard expense={expense} />
            </ScrollView>

            <FloatingButton
                onPress={() => console.log("Add")}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F7F8FA",
    },

    greeting: {
        fontSize: 28,
        fontWeight: "bold",
        marginHorizontal: 20,
        marginTop: 10,
        marginBottom: 20,
    },
});