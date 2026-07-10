import { ExpenseContext } from "@/context/ExpenseContext";
import { Expense } from "@/types/Expense";
import { useLocalSearchParams } from "expo-router";
import { useContext } from "react";
import { View } from "react-native";
export default function ExpenseDetailScreen() {
    const { id } = useLocalSearchParams();
    const { expenses } = useContext(ExpenseContext);
    const expense = expenses.find((item: Expense) => item.id === id);
    return (
        <View>
            {/* Yapılacak! */}
        </View>
    );
}
