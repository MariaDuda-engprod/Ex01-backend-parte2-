const express = require("express");
const router = express.Router();

const service = require("../Servcie/funcionarioService");


// GET listar
router.get("/funcionarios", (req, res) => {

    const lista = service.listar();
    res.json(lista);

});


// POST inserir
router.post("/funcionarios", (req, res) => {

    const funcionario = req.body;

    service.inserir(funcionario);

    res.send("Funcionário inserido com sucesso");

});


// PUT atualizar
router.put("/funcionarios/:id", (req, res) => {

    const id = req.params.id;
    const funcionario = req.body;

    service.atualizar(id, funcionario);

    res.send("Funcionário atualizado");

});


// DELETE excluir
router.delete("/funcionarios/:id", (req, res) => {

    const id = req.params.id;

    service.excluir(id);

    res.send("Funcionário removido");

});

module.exports = router;