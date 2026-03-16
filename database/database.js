let usuarios = []

function adicionarUsuario(usuario) {
    usuarios.push(usuario)
}

function listarUsuarios() {
    return usuarios
}

function limparBanco() {
    usuarios = []
}

module.exports = {
    adicionarUsuario,
    listarUsuarios,
    limparBanco
}