import BalanceCard from "@/components/BalanceCard";
import FloatingButton from "@/components/FloatingButton";
import SectionTitle from "@/components/SectionTitle";
import TransactionCard from "@/components/TransactionCard";

import { ExpenseContext } from "@/context/ExpenseContext";
import { router } from "expo-router";
import { useContext } from "react";
import { FlatList, ScrollView, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
    const { expenses } = useContext(ExpenseContext);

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
                    renderItem={({ item }) => <TransactionCard expense={item} onPress={() => router.push(`./home/${item.id}`)} />}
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