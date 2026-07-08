import BalanceCard from "@/components/BalanceCard";
import FloatingButton from "@/components/FloatingButton";
import SectionTitle from "@/components/SectionTitle";
import TransactionCard from "@/components/TransactionCard";

import { Expense } from "@/types/Expense";
import { router } from "expo-router";
import { FlatList, ScrollView, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export const expenses: Expense[] = [
    {
        id: "1",
        title: "Burger King",
        amount: 250,
        category: "food",
        type: "expense",
        date: "2025-07-01",
    },
    {
        id: "2",
        title: "Migros",
        amount: 680,
        category: "shopping",
        type: "expense",
        date: "2025-07-02",
    },
    {
        id: "3",
        title: "Salary",
        amount: 15000,
        category: "salary",
        type: "income",
        date: "2025-07-03",
    },
    {
        id: "4",
        title: "Taxi",
        amount: 120,
        category: "transport",
        type: "expense",
        date: "2025-07-03",
    },
    {
        id: "5",
        title: "Netflix",
        amount: 230,
        category: "entertainment",
        type: "expense",
        date: "2025-07-04",
    },
];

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

                <FlatList
                    data={expenses}
                    renderItem={({ item }) => <TransactionCard expense={item} />}
                    keyExtractor={item => item.id}
                />

            </ScrollView>

            <FloatingButton
                onPress={() => router.push("./home/addExpense")}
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