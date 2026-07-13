const motoristas = require("../data/motoristas");

// GET
exports.listar = (req, res) => {
res.status(200).json(motoristas);
};

// GET POR ID
exports.buscar = (req, res) => {

const id = parseInt(req.params.id);

const motorista = motoristas.find(m => m.id === id);

if (!motorista) {
return res.status(404).json({
mensagem: "Motorista não encontrado"
});
}

res.status(200).json(motorista);
};

// POST
exports.cadastrar = (req, res) => {

const novo = req.body;

motoristas.push(novo);

res.status(201).json({
mensagem: "Motorista cadastrado",
motorista: novo
});

};

// DELETE
exports.remover = (req, res) => {

const id = parseInt(req.params.id);

const indice = motoristas.findIndex(m => m.id === id);

if (indice === -1) {
return res.status(404).json({
mensagem: "Motorista não encontrado"
});
}

motoristas.splice(indice,1);

res.status(200).json({
mensagem:"Motorista removido"
});

};