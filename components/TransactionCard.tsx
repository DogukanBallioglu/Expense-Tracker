import { Category, Expense } from "@/types/Expense";

import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Pressable, StyleSheet, Text, View } from "react-native";

type TransactionCardProps = {
    expense: Expense,
    onPress: () => void;
};

const icons: Record<
    Category,
    React.ComponentProps<typeof FontAwesome>["name"]
> = {
    food: "cutlery",
    transport: "taxi",
    shopping: "shopping-cart",
    salary: "money",
    health: "medkit",
    entertainment: "film",
    other: "circle",
};

export default function TransactionCard({
    expense,
    onPress,
}: TransactionCardProps) {
    return (
        <Pressable style={styles.container} onPress={onPress}>
            <View style={styles.leftContainer}>
                <View style={styles.iconContainer}>
                    <FontAwesome
                        name={icons[expense.category]}
                        size={20}
                        color="#3B82F6"
                    />
                </View>

                <View>
                    <Text style={styles.title}>{expense.title}</Text>
                    <Text style={styles.category}>
                        {expense.category.charAt(0).toUpperCase() + expense.category.slice(1)}
                    </Text>
                </View>
            </View>

            <Text
                style={[
                    styles.amount,
                    {
                        color: expense.type === "expense" ? "#FF6B6B" : "#2ECC71",
                    },
                ]}
            >
                {expense.type === "expense" ? "-" : "+"}₺{expense.amount}
            </Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: "white",
        borderRadius: 16,
        padding: 15,
        marginHorizontal: 20,
        marginBottom: 12,

        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },

    leftContainer: {
        flexDirection: "row",
        alignItems: "center",
    },

    iconContainer: {
        width: 45,
        height: 45,
        borderRadius: 22.5,
        backgroundColor: "#E8F1FF",

        justifyContent: "center",
        alignItems: "center",

        marginRight: 12,
    },

    title: {
        fontSize: 16,
        fontWeight: "600",
    },

    category: {
        fontSize: 13,
        color: "#777",
        marginTop: 2,
    },

    amount: {
        fontSize: 18,
        fontWeight: "bold",
    },
});