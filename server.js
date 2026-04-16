const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static('public'));

let pedidos = [];

// Recibir pedido
app.post('/pedido', (req, res) => {
    const nuevoPedido = {
        ...req.body,
        hora: new Date().toLocaleTimeString(),
        timestamp: new Date()
    };

    pedidos.push(nuevoPedido);

    console.log("Nuevo pedido:", nuevoPedido);

    res.send("Pedido recibido en cocina 👨‍🍳");
});

// Enviar pedidos (solo los de las últimas 24 horas)
app.get('/pedidos', (req, res) => {

    const ahora = Date.now();

    pedidos = pedidos.filter(p => {
        const tiempoPedido = new Date(p.timestamp).getTime();
        return (ahora - tiempoPedido) < 86400000; // 24 horas
    });

    res.json(pedidos);
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
