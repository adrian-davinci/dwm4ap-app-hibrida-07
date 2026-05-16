import express from 'express';
import dotenv from 'dotenv';
import ProductManager from './ProductManager.js';
import userRoutes from './routes/userRoutes.js';
import connectDB from './db.js';
import authMiddleware from './middlewares/authMiddleware.js';

dotenv.config();
connectDB();

const app = express();
const PORT = process.env.PORT || 8080;
const manager = new ProductManager();

app.use(express.json());
app.use(express.static('public'));

// Middleware
app.use((req, res, next) => {
    console.log('Soy el middleware!');
    next();
});

// Rutas de usuarios
app.use('/api/users', userRoutes);

// Productos públicos
app.get("/api/products", (req, res) => {
    const products = manager.getProducts();
    res.json(products);
});

app.get("/api/products/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const product = manager.getProductById(id);
    if (!product) return res.status(404).json({ error: "Producto no encontrado" });
    res.json(product);
});

// Productos protegidos con JWT
app.post("/api/products", authMiddleware, (req, res) => {
    try {
        const { nombre, categoria, descripcion } = req.body;
        if (!nombre || !categoria || !descripcion) {
            return res.status(400).json({ error: "Faltan campos obligatorios" });
        }
        const newProduct = manager.addProduct({ nombre, categoria, descripcion });
        res.status(201).json(newProduct);
    } catch (error) {
        res.status(500).json({ error: "Error al crear el producto", message: error.message });
    }
});

app.put("/api/products/:id", authMiddleware, (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const updated = manager.updateProduct(id, req.body);
        if (!updated) return res.status(404).json({ error: "Producto no encontrado" });
        res.json({ message: "Producto actualizado", product: updated });
    } catch (error) {
        res.status(500).json({ error: "Error al actualizar" });
    }
});

app.delete("/api/products/:id", authMiddleware, (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const deleted = manager.deleteProductById(id);
        if (!deleted) return res.status(404).json({ error: "Producto no encontrado" });
        res.json({ message: "Producto eliminado con éxito" });
    } catch (error) {
        res.status(500).json({ error: "Error al eliminar" });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});