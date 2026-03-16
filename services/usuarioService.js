const {adicionarUsuario, listarUsuarios } = require("../database/database")

function cadastrarUsuario(nome) {
    if (!nome) {
        return false
    }

    const usuario = { nome }
    

    adicionarUsuario(usuario)

    return true
}

function totalUsuarios() {
    return listarUsuarios().length
}

module.exports = { cadastrarUsuario, totalUsuarios }