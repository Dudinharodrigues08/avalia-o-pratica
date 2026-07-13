const express = require ("express");
const router = express.Router();
const controller = require ("../controllers/motoristasController");
router.get("/", controller.listar);
router.get("/:id",controller.buscar);
router.post("/",controller.cadastrar);
router.delete("/:id",controller.remover);

module.exports = router;