const { cadastrarUsuario, totalUsuarios } = require("../services/usuarioService")
const { limparBanco } = require("../database/database")

beforeEach(() => {
    limparBanco()
})

describe("Testando o usuarioService", () => {
    test("Deve cadastrar um usuário", () => {
            cadastrarUsuario("cadu")

            expect(totalUsuarios()).toBe(1)
    })

    test("Não deve cadastrar usuário sem nome", () => {
        const resultado = cadastrarUsuario()

        expect(resultado).toBe(false)

    })
})