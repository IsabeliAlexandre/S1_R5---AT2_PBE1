const express = require (`express`);//faz o arquivo express funcionar
const app = express();
const PORT = 8081;// servidor rodará na porta 8081
const fs = require("fs");

app.post(`/usuarios`,(req,res) =>{
    try {
        const data = fs.readFileSync('./usuarios.json', 'utf-8');
        const { nome, email, senha } = req.query; //coleta essas informações

        // cada um desses "if's" restringe algo específico
        if (nome.length <= 2){ //o nome do usuário precisa ter pelo menos 3 caracteres
            return res.status(400).json({message:"Erro: O nome precisa ter no mínimo de 3 caracteres"});
        }
        if (!email.includes("@")){ // o e-mail do usuário precisa conter @
            return res.status(400).json({message:"Erro: Seu email tem que conter arroba"});
        }
        if (senha.length <= 3){// a senha do usuário precisa conter no mínino 4 caracteres 
            return res.status(400).json({message:"Erro: A senha deve ter no mínino 4 caracteres"});
        }
          const arquivo = path.join(__dirname, "usuarios.json"); //serve pra salvar o nome e o caminho do arquivo.
        
        let usuarios = [];
        if (fs.existsSync(arquivo)) { // esse if vai analisar se o arquivo existe mesmo 
            const data = fs.readFileSync(arquivo, "utf-8");
            usuarios = JSON.parse(data);
        } 
    
        usuarios.push({ nome, email, senha }); //adiciona mais itens
        res.status(200).json({ message: `Olá ${nome} seu usuário foi criado` });


     } catch (error) { //recebe informaçãoes sobre os erros
         console.error("Erro: ", error);
         res.status(500).json({errorMessage: error});
     }
 })
app.listen(PORT, () =>{
    console.log(`Servidor rodando em localhost: ${PORT}`) //vai fazer o servidor rodar na porta em que escolhemos 
}) 
