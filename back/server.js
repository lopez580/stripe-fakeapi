require('dotenv').config();
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const express = require('express');
const cors = require('cors');


const app = express();

const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());


app.get('/', (req, res) => {
    res.json({ mensaje: 'backend funcionando correctamente!' });
})


//obtener productos

app.get('/api/productos', async (req, res) => {
    try {
        console.log("PETICION RECIBIDA ");
        const response = await fetch('https://fakestoreapi.com/products');
        const data = await response.json();
        console.log('se obtuvieron ${productos.length} productos');
        res.json(data);
    } catch (error) {
        console.error("ERROR", error);
        res.status(500).json({ error: 'Error al obtener los productos' });

    }
});
// Ruta para crear sesión de checkout de Stripe
app.post('/api/create-checkout-session', async (req, res) => {
    try {
        const { productId, productName, productPrice } = req.body;

        console.log('Creando sesión de pago para:', { productId, productName, productPrice });

        // Crear sesión de Stripe
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: [
                {
                    price_data: {
                        currency: 'usd',
                        product_data: {
                            name: productName,
                        },
                        unit_amount: Math.round(productPrice * 100), // Stripe usa centavos
                    },
                    quantity: 1,
                },
            ],
            mode: 'payment',
            success_url: 'http://localhost:8080/success.html',
            cancel_url: 'http://localhost:8080/cancel.html',
        });

        res.json({ url: session.url });

    } catch (error) {
        console.error('Error creando sesión:', error);
        res.status(500).json({ error: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});