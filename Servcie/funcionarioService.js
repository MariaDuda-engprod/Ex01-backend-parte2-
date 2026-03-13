const repository = require("../Repository/funcionarioRepository");

function listar() {
    return repository.getFuncionarios();
}

function inserir(funcionario) {
    repository.addFuncionario(funcionario);
}

function atualizar(id, funcionario) {
    repository.updateFuncionario(id, funcionario);
}

function excluir(id) {
    repository.deleteFuncionario(id);
}

module.exports = {
    listar,
    inserir,
    atualizar,
    excluir
};