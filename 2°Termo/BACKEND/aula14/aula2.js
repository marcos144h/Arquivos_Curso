function verificar(nome,quantidade){
    if (nome.trim()!== "" && quantidade >= 0 && Number.isInteger(quantidade) && quantidade >=0){
        console.log("pode cadastrar");
    }else{
        console.log("dados invalidos");
    }
}
verificar("mouse", 4);
verificar("mouse", 0);
verificar("mouse", -1);
verificar("", 4);
verificar("mouse", 4);