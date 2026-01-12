import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

interface ProductCardProps {
    product: {
        id: string;
        name: string;
        price: number;
        imageUrl: string; // Changed from 'image' to 'imageUrl'
    };
    onPress: () => void;
}

export default function ProductCard({ product, onPress }: ProductCardProps) {
    return (
        <TouchableOpacity style={styles.card} onPress={onPress}>
            <Image source={{ uri: product.imageUrl || 'https://via.placeholder.com/300' }} style={styles.image} />
            <View style={styles.info}>
                <Text style={styles.name}>{product.name}</Text>
                <Text style={styles.price}>${Number(product.price).toFixed(2)}</Text>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        borderRadius: 8,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
        overflow: 'hidden',
        width: '48%',
    },
    image: {
        width: '100%',
        height: 150,
    },
    info: {
        padding: 10,
    },
    name: {
        fontSize: 14,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    price: {
        fontSize: 14,
        color: '#6200ea',
        fontWeight: 'bold',
    },
});
