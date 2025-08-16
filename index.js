class hero{
	constructor(nome, idade, tipo){
    	this.nome = nome
        this.idade = idade
        this.tipo = tipo
    }
    
    attack(){
    	let ataque
        
    	if(this.tipo === "Mago"){
        	ataque = "magia"
        } else if(this.tipo === "Guerreiro") {
        	ataque = "espada"
        } else if(this.tipo === "Monge") {
        	ataque = "artes marciais"
        } else if(this.tipo === "Ninja") {
        	ataque = "shuriken"
        } else {
        	console.log("Este tipo nao existe")
        }
        
        console.log(`O ${this.tipo} atacou usando ${ataque}`)
    }
}

let guerreiro = new hero("Baltazar", 28, "Guerreiro")

guerreiro.attack()