import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Pressable, StyleSheet } from "react-native";

export default function FloatingButton({ onPress }: { onPress: () => void }) {
    return (
        <Pressable style={styles.button} onPress={onPress}>
            <FontAwesome name="plus" size={24} color="white" />
        </Pressable>
    )
}

const styles = StyleSheet.create({
    button: {
        position: "absolute",
        bottom: 30,
        right: 30,
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: "#3B82F6",

        justifyContent: "center",
        alignItems: "center",

        elevation: 5,

        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
    },
    text: {
        color: "white",
        fontSize: 32,
        fontWeight: "bold",
    },
});