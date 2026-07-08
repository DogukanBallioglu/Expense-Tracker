import { Stack } from "expo-router";

export default function HomeLayout() {
    return (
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
    );
}