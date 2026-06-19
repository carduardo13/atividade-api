const fs = require("fs");

function getTodosProjetos() {
    return JSON.parse(fs.readFileSync("projetos.json"))
}


function getProjetoPorID(id) {
    const projetos = getTodosProjetos();
    const projeto = projetos.filter(projeto => projeto.id == id)[0]
    return projeto
}  




function postNovoProjeto(corpo) {
    const projetos = getTodosProjetos();
    if (!corpo.id) {corpo.id = String(projetos.length +1)}

    const projetosAtualizados = [...projetos, corpo]
    fs.writeFileSync("projetos.json", JSON.stringify(projetosAtualizados))
    return projetosAtualizados
}


function atualizaProjetos(id, corpo) {
    const projetos = getTodosProjetos();
    const indice   = projetos.findIndex(projeto => projeto.id == id); 
    const projetoModificado = {...projetos[indice], ...corpo};
    projetos[indice] = projetoModificado;

    fs.writeFileSync("projetos.json", JSON.stringify(projetos))
    return projetoModificado
}

function deletarProjetoPorId(id) {
    const projetos = getTodosProjetos();
    const indice = projetos.findIndex(p => p.id == id);
    
    console.log("Buscando projeto com ID:", id);
    console.log("Índice encontrado:", indice);
    console.log("Total de projetos antes:", projetos.length);
    
    if (indice === -1) {
        console.log("❌ Projeto não encontrado!");
        throw new Error("Projeto nao encontrado");
    }
    
    const projetoRemovido = projetos.splice(indice, 1)[0];
    console.log("✅ Projeto removido:", projetoRemovido);
    console.log("Total de projetos depois:", projetos.length);
    
    fs.writeFileSync("projetos.json", JSON.stringify(projetos));
    return projetos;
}

module.exports = {
    getTodosProjetos,
    getProjetoPorID,
    postNovoProjeto,
    atualizaProjetos,
    deletarProjetoPorId

}