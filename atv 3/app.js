const express = require (`express`); // faz o arquivo express funcionar 
const app = express();
const PORT = 8081; //roda na porta 8081 
app.use(express.json()); 
const fs = require("fs")

app.post(`/soma`,(req,res) =>{
   try {
     const{num} = req.body; //irá conter as informações para somar os números 

     let soma = num.reduce((acumulador, num) =>{  //acumula os resultados, pega o anterior e junto com o próximo, como se fosse uma soma
        if (isNaN(num)) {
            return res.status(400).json({message: `Valor inválido, digite apenas números`}) // erro 400 caso coloque um valor incorreto
        }
        return acumulador + num

    }, 0)

    res.status(400).json({resultado: soma}); 

        
   } catch (error) { //recebe informaçãoes sobre os erros
    console.error(`Erro`, error);
    res.status(500).json({errorMessage: error});
   }
})

app.listen(PORT, () =>{  //servidor rodará nessa porta
    console.log(`Servidor rodando em localhost: ${PORT}`)

}) 
