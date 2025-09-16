const express = require (`express`); //faz o arquivo express funcionar 
const app = express();
const PORT = 8081; // rodará na porta 8081
app.use(express.json()); 

app.post(`/alunos/notas`, (req,res) =>{
    try {
        const{aluno:{nome, nota, situacao}} = req.body; // requer as informações do aluno 
        console.log(nome, nota, situacao);
        
        if(isNaN(nota)){ //impede o usuário escrever uma nb=nota que não seja número 
             console.log("Digite um número válido")
        }

        const soma = nota((soma,nota) => soma + nota); //soma as notas que o usuário colocaou 
        const media = soma/nota.lentgh; //retorna a quantidade de caracteres 

        if(media <= 6){// se a média for menor que 6, retorna a situação de REPROVADO, se não, APROVADO 
             console.log(`Seu nome é ${nome} sua média é ${media} e você está REPROVADO`)
        }else{
            res.status(200).json({message: `Seu nome é ${nome} sua média é ${media} e você está APROVADO`});
        }

    } catch (error) {//recebe informaçãoes sobre os erros
        console.error(`Erro`, error);
    res.status(500).json({errorMessage: error});
    }
})

app.listen(PORT, () =>{
    console.log(`Servidor rodando em localhost: ${PORT}`) // servidor rodará nessa porta

}) 