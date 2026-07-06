import { Pressable, StyleSheet, Text, View } from "react-native";

type SectionTitleProps = {
    title: string;
    actionText?: string;
    onPress?: () => void;
};

export default function SectionTitle({
    title,
    actionText,
    onPress
}: SectionTitleProps) {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>{title}</Text>
            {
                actionText && (
                    <Pressable onPress={onPress}>
                        <Text style={styles.actionText}>{actionText}</Text>
                    </Pressable>
                )
            }
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginHorizontal: 20,
        marginBottom: 15,
        marginTop: 10,
    },

    title: {
        fontSize: 22,
        fontWeight: "bold",
    },

    actionText: {
        fontSize: 14,
        color: "#3B82F6",
    },
});