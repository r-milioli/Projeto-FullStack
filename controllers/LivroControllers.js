const express = require('express');
const router = express.Router();
const Livro = require('../model/livos');

// GET todos livros
router.get('/', async (req, res) => {
    try {
        const livros = await Livro.findAll();
        res.json(livros);
    } catch (err) {
        res.status(500).json({ erro: 'Erro ao buscar livros.'})
    }

});

// GET  livros por ID
router.get('/:id', async (req, res) => {
 try{

  const livro = await Livro.findByPk(req.params.id);
    if(livro) {
        res.json(livro);
    } else {
        res.status(404).json({erro: 'livro não encontrado.'});
    } 
} catch (erro) {
    res.status(500).json({ erro: 'Erro ao buscar livro.'});
}
});

// POST livros
router.post('/', async (req, res) => {
    try {
        const{ nome, imagem, descricao, preco } = req.body;
        const novolivro = await Livro.create({ nome, imagem, descricao, preco });
        res.status(201).json(novolivro);
    } catch (err) {
        res.status(500).json({erro: 'Erro ao criar livro.'});
    }

});

// DELETE  livros
router.delete('/:id', async (req, res) => {
 try {
    const livro = await Livro.findByPk(req.params.id);
    if (livro) {
        await livro.destroy();
        res.json({mensage: 'Livro deletado com sucesso.'});
    } else {
        res.status(404).json({ erro: 'livro não encontrado.'});
    }
 } catch (err) {
    res.status(500).json({ erro: 'Erro ao deletar livro.'});
 }
});

module.exports = router;