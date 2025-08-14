const express = require('express');
const sequelize = require('./database/db');
const cors = require('cors');
const livroController = require('./controllers/LivroControllers');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cors());

app.use('/livros', livroController);

async function startServer() {
    try {
        await sequelize.authenticate();
        console.log('Conexão com MySQL estabelecida.');
        await sequelize.sync();

        app.listen(PORT, () => {
            console.log(`Servidor rodadndo na porta ${PORT}`);
        });
    } catch (error) {
        console.error('Erro ao iniciar o servidor:', error);
    }
}

startServer();