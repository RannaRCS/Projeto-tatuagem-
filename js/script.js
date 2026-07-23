//seleção do DOM (ducumment object mode) é todo o codigo html 
//no js tem como chamar variavel sendo let ou var (sendo que o let consegue acusar um erro em que a variavel tenha o mesmo nome o var não acusa o erro)

let menu = document.querySelector('.menu');
let btnMenu = document.querySelector('.btn-menu');
let links = document.querySelectorAll ('.menu a') 

//console.log(menu);
//console.log(btnMenu);

function manipularMenu(){
    //console.log('função acionada')

    menu.classList.toggle('menu-open');
    btnMenu.classList.toggle('x');
}

function fecharMenu(){
    //console.log('função acionada')

    menu.classList.remove('menu-open');
    btnMenu.classList.remove('x');
}

//ao clicar no botao vai chamar a função vai ser acionada
btnMenu.addEventListener('click',manipularMenu)


// Estrura de repetição i representa o nume inicial e final todas dos links 

/* ++ é uma abreviação de soma (<4 é o total de link por exmplo temos 4 links {0,1,2,3} para rodar
for(let i=0; i<4; i++){
    links [i] .addEventListener ('click', fecharMenu);
}*/


//estrura de repetição especifica para lista, não precisa numerar 
links.forEach(function(link){
    link.addEventListener('click', fecharMenu);
});

