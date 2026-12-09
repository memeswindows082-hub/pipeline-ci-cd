const request = require("supertest");
const app = require("./app");

describe("Testes da API", () => {
  test("Deve retornar mensagem de sucesso", async () => {
    const resposta = await request(app).get("/");

    expect(resposta.status).toBe(200);
    expect(resposta.text).toBe("Pipeline CI/CD funcionando!");
  });
});