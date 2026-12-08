const fs = require("node:fs")
const path = require("node:path")
const arquivo=path.join(__dirname,"materiais.json");

const texto=fs.readFileSync(arquivo,"utf8");
const recuperadas=JSON.parse(texto);
console.log(recuperadas[0].nome);
console.log(`quantidade: ${recuperadas[0].quantidade}`);

try{
    const recuperadas=JSON.parse(texto);
    console.log(recuperadas[0].nome);
    console.log(`quantidade: ${recuperadas[0].quantidade}`);
} catch (error) {
    console.error("Erro ao parsear o JSON:", error);
}