const { adicionarUsuario, listarUsuarios, limparBanco} = require("../database/database")

beforeEach(() => {
    limparBanco()
})

test("Deve adicionar um usuário", () => {
    adicionarUsuario({ nome: "Lauriene" })

    const usuario = listarUsuarios()

    expect(usuario.length).toBe(1)
})

test("Banco deve começar vazio", () => {
   const usuarios = listarUsuarios()
   
   expect(usuarios.length).toBe(0)
})
