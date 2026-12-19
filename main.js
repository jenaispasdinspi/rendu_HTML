let state= false

function dark_mode(){

    if(state==false){

        state=true

        document.getElementById("button-text").textContent="Light Mode"

        h=document.getElementById("body-style")
        h.style.background="rgb(13, 17, 22)"

        r=document.getElementById("ranger")
        r.style.background="rgb(13, 17, 22)"

        a=document.getElementById("accel")
        a.style.background="rgb(13, 17, 22)"

        p=document.getElementById("pursuit")
        p.style.background="rgb(13, 17, 22)"

        j=document.getElementById("jugg")
        j.style.background="rgb(13, 17, 22)"

        m=document.getElementById("mini")
        m.style.background="rgb(13, 17, 22)"

        t=document.getElementById("turret")
        t.style.background="rgb(13, 17, 22)"

        k=document.getElementById("kingpin")
        k.style.background="rgb(13, 17, 22)"

        g=document.getElementById("gatling")
        g.style.background="rgb(13, 17, 22)"

        c=document.getElementById("competitors")
        c.style.background="rgb(38, 52, 61)"

        i=document.getElementById("intro-style")
        i.style.background="rgb(38, 52, 61)"

        txt=document.getElementById("text-style").style.color= "rgb(255, 255, 255)"

        txt=document.getElementById("credit-style").style.color= "rgb(255, 255, 255)"      

    }
    else{

        state=false

        document.getElementById("button-text").textContent="Dark Mode"

        h=document.getElementById("body-style")
        h.style.background="rgb(210, 241, 255)"

        r=document.getElementById("ranger")
        r.style.background="rgb(177, 208, 230)"

        a=document.getElementById("accel")
        a.style.background="rgb(177, 208, 230)"

        p=document.getElementById("pursuit")
        p.style.background="rgb(177, 208, 230)"

        j=document.getElementById("jugg")
        j.style.background="rgb(177, 208, 230)"

        m=document.getElementById("mini")
        m.style.background="rgb(177, 208, 230)"

        t=document.getElementById("turret")
        t.style.background="rgb(177, 208, 230)"

        k=document.getElementById("kingpin")
        k.style.background="rgb(177, 208, 230)"

        g=document.getElementById("gatling")
        g.style.background="rgb(177, 208, 230)"

        c=document.getElementById("competitors")
        c.style.background="rgb(177, 208, 230)"

        i=document.getElementById("intro-style")
        i.style.background="rgb(177, 208, 230)"

        txt=document.getElementById("text-style").style.color= "rgb(0, 0, 0)"

        txt=document.getElementById("credit-style").style.color= "rgb(0, 0, 0)" 
    }
}

class Character{

    constructor(name, hp, dmg, speed, burst){
        this.name= name
        this.hp= hp
        this.dmg= dmg
        this.speed= speed
        this.burst= burst
    }
} 

let Accelerator= new Character("Accelerator", 275, 5, 3, 10)
let Ranger= new Character("Ranger", 200, 40, 1, 1)
let outcome= ""

function attack(character, character2){
    let total= 0 
    let total2= 0
    if (character.name == "Ranger"){
        for(let i=1; i <= character.burst; i = i+1){
            let accuracy= Math.random()
            if (accuracy <= 0.9){
                total += character.dmg
                character2.hp= character2.hp - character.dmg    
            }
        }
        console.log("Accelerator took " + total + " damage.")
        outcome += "Accelerator took " + total + " damage. \n" 
    }

    else if (character.name == "Accelerator"){
        for(let i=1; i <= character.burst; i = i+1){
            let accuracy= Math.random()
            if (accuracy <= 0.6){
                total2 += character.dmg
                character2.hp= character2.hp - character.dmg    
            }
        }
        console.log("Ranger took " + total2 + " damage.")
        outcome += "Ranger took " + total2 + " damage. \n"
    }
}

function combat(){
    while(Accelerator.hp > 0 && Ranger.hp > 0){
        attack(Accelerator, Ranger)
        if(Ranger.hp <= 0){
            Ranger.hp = 0
            console.log("Accelerator's health: " + Accelerator.hp)
            outcome += "Accelerator's health: " + Accelerator.hp + ". \n"
            console.log("Ranger's health: " + Ranger.hp)
            outcome += "Ranger's health: " + Ranger.hp + ". \n"
            break
        }
        attack(Ranger, Accelerator)
        if(Accelerator.hp <= 0){
            Accelerator.hp = 0
            console.log("Accelerator: " + Accelerator.hp)
            outcome += "Accelerator's health: " + Accelerator.hp + ". \n"
            console.log("Ranger: " + Ranger.hp)
            outcome += "Ranger's health: " + Ranger.hp + ". \n"
            break
        }
        console.log("Accelerator: " + Accelerator.hp)
        outcome += "Accelerator's health: " + Accelerator.hp + ". \n"
        console.log("Ranger: " + Ranger.hp)
        outcome += "Ranger's health: " + Ranger.hp + ". \n"
    }
    document.getElementById("outcome2").textContent=outcome
}