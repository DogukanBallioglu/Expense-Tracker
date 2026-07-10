import { ExpenseContext } from "@/context/ExpenseContext";
import { Category, Expense, TransactionType } from "@/types/Expense";
import { router } from "expo-router";
import { useContext, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";


export default function AddExpenseScreen() {

    const categories: Category[] = [
        "food",
        "shopping",
        "transport",
        "salary",
        "health",
        "entertainment",
        "other",
    ];

    const transactiontypes: TransactionType[] = [
        "income",
        "expense",
    ];

    const { expenses, setExpenses } = useContext(ExpenseContext);


    const [title, setTitle] = useState("");
    const [price, setPrice] = useState("");
    const [category, setCategory] = useState<Category>("food");
    const [type, setType] = useState<TransactionType>("expense");

    return (

        <View style={styles.container}>
            <Text style={styles.label}>Product Name</Text>
            <TextInput
                style={styles.input}
                placeholder="Enter name of product"
                onChangeText={setTitle}
                value={title}
            />

            <Text style={styles.label}>Product Price</Text>
            <TextInput
                style={styles.input}
                placeholder="Enter price of product"
                value={price}
                onChangeText={setPrice}
                keyboardType="numeric"
            />

            <Text style={styles.label}>Product Category</Text>
            <View style={styles.categoryRow}>
                {categories.map((item) => (
                    <Pressable
                        key={item}
                        style={({ pressed }) => [
                            styles.categoryButton,
                            category === item && styles.selectedCategoryButton,
                            pressed && styles.pressedCategoryButton
                        ]}
                        onPress={() => setCategory(item)}>
                        <Text style={category === item && { color: "white" }}>{item}</Text>
                    </Pressable>
                ))}
            </View>

            <Text style={styles.label}>Transaction Type</Text>
            <View style={styles.categoryRow}>
                {transactiontypes.map((item) => (
                    <Pressable
                        key={item}
                        style={({ pressed }) => [
                            styles.categoryButton,
                            type === item && styles.selectedTransactionType,
                            pressed && styles.pressedTransactionType
                        ]}
                        onPress={() => setType(item)}
                    >
                        <Text>{item}</Text>
                    </Pressable>
                ))}

            </View>


            <Pressable style={styles.saveButton} onPress={() => {
                const newExpense: Expense = {
                    id: Date.now().toString(),
                    title,
                    amount: parseFloat(price),
                    category,
                    type,
                    date: new Date().toISOString(),
                }

                setExpenses([...expenses, newExpense]);
                router.back();
            }}>
                <Text style={styles.saveButtonText}>Save</Text>
            </Pressable>
        </View>
    )

}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F7F8FA",
        padding: 20,
    },

    label: {
        color: "#1f2937",
        fontWeight: "bold",
        fontSize: 16,
        marginBottom: 8,
    },

    input: {
        height: 50,
        borderColor: "#ddd",
        borderWidth: 1,
        borderRadius: 10,
        padding: 15,
        fontSize: 16,
        marginBottom: 10,
    },

    row: {
        flexDirection: "row",
        justifyContent: "space-between"
    },

    saveButton: {
        backgroundColor: "#3B82F6",
        padding: 15,
        borderRadius: 10,
        alignItems: "center",
    },

    saveButtonText: {
        color: "white",
        fontSize: 16,
        fontWeight: "bold",
    },

    categoryRow: {
        flexDirection: "row",
        flexWrap: "wrap",
        marginBottom: 10,
    },

    categoryButton: {
        backgroundColor: "white",
        padding: 15,
        borderRadius: 10,
        alignItems: "center",
        marginRight: 10,
        marginBottom: 10,
    },

    selectedTransactionType: {
        backgroundColor: "rgba(100, 255, 86, 0.25)",
        borderColor: "#b2ffafff",
        borderWidth: 1.1,
    },

    pressedTransactionType: {
        backgroundColor: "rgba(100, 255, 86, 0.25)",
        borderColor: "#b2ffafff",
        borderWidth: 1.1,
    },

    pressedCategoryButton: {
        backgroundColor: "rgba(59,130,246,0.25)",
        borderColor: "#2563EB",
        borderWidth: 1.1,
    },

    selectedCategoryButton: {
        backgroundColor: "rgba(59,130,246,0.25)",
        borderColor: "#2563EB",
        borderWidth: 1
    }
});