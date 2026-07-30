import { useEffect, useState } from "react";
import api from '../../axios';

function ProductTable() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchProduct = async () => {
        try {
            setLoading(true);
            const res = await api.get('/products');
            setProducts(res.data);
        } catch (error) {
            console.error('Error Fetching Products: ', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProduct();
    }, []);

    if (loading) return <p>Loading Products...</p>;
    if (!products.length) return <p>No products found.</p>;

    return (
        <>
            <table border={1} cellPadding={8}>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Category</th>
                        <th>Stock</th>
                        <th>Image</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map((product) => (
                        <tr key={product._id}>
                            <td>{product.name}</td>
                            <td>{product.price}</td>
                            <td>{product.category}</td>
                            <td>{product.stock === 0 ? 'Out of Stock' : product.stock}</td>
                            <td>
                                <img src={product.imageUrl} alt={product.name} width={50} />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    );
}

export default ProductTable;
