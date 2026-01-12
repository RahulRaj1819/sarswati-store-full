import { View, Text, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

export default function HomeScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Welcome to Sarswati Store</Text>
            <Text style={styles.subtitle}>Premium E-commerce Experience</Text>
            <Link href="/(tabs)/shop" style={styles.link}>
                <Text style={styles.linkText}>Go to Shop</Text>
            </Link>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#4a148c',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 16,
        color: '#7b1fa2',
        marginBottom: 20,
    },
    link: {
        padding: 15,
        backgroundColor: '#6200ea',
        borderRadius: 10,
    },
    linkText: {
        color: '#fff',
        fontWeight: 'bold',
    },
});
