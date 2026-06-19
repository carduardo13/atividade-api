const { getTodosProjetos, getProjetoPorID, postNovoProjeto, atualizaProjetos, deletarProjetoPorId } = require("../servicos/servicosProjetos")

function getProjetos(req, res) {
    try {
        const projetos = getTodosProjetos()
        return res.status(200).send(projetos)
    } catch (error) {
        return res.status(500).send(error.message)
    }
}

function getProjetoID(req, res) {
    try {
        const id = req.params.id;
        const projeto = getProjetoPorID(id)
        return res.status(200).send(projeto)
    } catch (error) {
        return res.status(500).send(error.message)
    }
}

function postProjetos(req, res) {
    try {
        const corpo = req.body;
        if (!corpo || Object.keys(corpo).length === 0) {
            return res.status(400).send("O corpo da req nao pode ser vazio!")
        }

        const novoProjeto = postNovoProjeto(corpo)
        return res.status(201).send(novoProjeto)
    } catch (error) {
        return res.status(500).send(error.message)
    }
}

function patchProjeto(req, res) {
    try {
        const id = req.params.id;
        const corpo = req.body;
        
        if (!corpo || Object.keys(corpo).length === 0) {
            return res.status(400).send("O corpo da req nao pode ser vazio!")
        }

        const projetoAtualizado = atualizaProjetos(id, corpo)
        return res.status(200).send(projetoAtualizado)
        
    } catch (error) {
        if (error.message === "Projeto nao encontrado") {
            return res.status(404).send("Projeto nao encontrado")
        }
        return res.status(500).send(error.message)
    }
}

function deletProjeto(req, res) {
    try {
        const id = req.params.id;
        
        // Verifica se o ID é válido
        if (!id) {
            return res.status(400).send("ID do projeto é obrigatório");
        }
        
        // Tenta deletar
        const resultado = deletarProjetoPorId(id);
        
        // Se chegou aqui, deletou com sucesso
        return res.status(200).send({ mensagem: "Projeto Deletado com sucesso" });
        
    } catch (error) {
        console.error("Erro ao deletar projeto:", error.message);
        
        // Verifica se é erro de projeto não encontrado
        if (error.message === "Projeto nao encontrado") {
            return res.status(404).send({ mensagem: "Projeto nao encontrado" });
        }
        
        // Qualquer outro erro
        return res.status(500).send({ mensagem: "Erro interno ao deletar projeto", erro: error.message });
    }
}

module.exports = {
    getProjetos,
    getProjetoID,
    postProjetos,
    patchProjeto,
    deletProjeto
}