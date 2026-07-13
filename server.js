const express = require("express");
const app = express ();
const porta = 3000;
app.use (express.json());
const moristasRoutes = require("./routes/motoristasRoutes");
app.use("/motoristas", moristasRoutes);
app.listen(porta,()=>{
    console.log(`Servidor rodando em http://localhost:${porta}`);
});
