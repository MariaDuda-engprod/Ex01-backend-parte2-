let funcionarios = [
    { id: 1, funcao: "Gerente", cpf: "11111111111" },
    { id: 2, funcao: "Programador", cpf: "22222222222" }
];

function getFuncionarios() {
    return funcionarios;
}

function addFuncionario(funcionario) {
    funcionarios.push(funcionario);
}

function updateFuncionario(id, novoFuncionario) {

    const index = funcionarios.findIndex(f => f.id == id);

    if (index !== -1) {
        funcionarios[index] = { id: Number(id), ...novoFuncionario };
    }
}

function deleteFuncionario(id) {

    funcionarios = funcionarios.filter(f => f.id != id);

}

module.exports = {
    getFuncionarios,
    addFuncionario,
    updateFuncionario,
    deleteFuncionario
};