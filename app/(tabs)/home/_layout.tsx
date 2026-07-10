import { ExpenseContext } from "@/context/ExpenseContext";
import { Expense } from "@/types/Expense";
import { Stack } from "expo-router";
import { useState } from "react";


export default function HomeLayout() {
    const [expenses, setExpenses] = useState<Expense[]>([]);

    return (
        <ExpenseContext.Provider value={{ expenses, setExpenses }}>
            <Stack>
                <Stack.Screen
                    name="index"
                    options={{
                        title: "Home",
                    }}
                />

                <Stack.Screen
                    name="addExpense"
                    options={{
                        title: "Yeni Gelir/Gider Ekle",
                    }}
                />

                <Stack.Screen
                    name="[id]"
                    options={{
                        title: "Expense Detail",
                    }}
                />

                <Stack.Screen
                    name="edit"
                    options={{
                        title: "Edit Expense",
                    }}
                />
            </Stack>
        </ExpenseContext.Provider >
    );
}