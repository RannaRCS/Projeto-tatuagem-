let infoLgpd = document.querySelector('.info-lgpd');
let btnLgpd = document.querySelector('.info-lgpd button');

//console.log(infoLgpd);
//console.log(btnLgpd);    (maneira de testar para ve se o javascript ta funcionanado [tem, q inspecionar o codico e ir em console para vbve se aparece])



//consição do usuario (se o usuario já fechar o LGPD não monstrar mais a mensagem)
// == é sinal de comparação (iguadade)
if (localStorage.getItem('fechouLGPD') == 'sim');
    infoLgpd.classList.add('d-none')


//Usar function é como se fosse usar uma função anonima porem não pode ser usada mais de 1 vez
btnLgpd.addEventListener('click', function(){

    infoLgpd.classList.add('d-none');
// localstorage é um espaço que tem dentro do navegador para guardar as informação da pessoa
// setItem cosigo ter as informação do usuario duas informações Key e Value 
    localStorage.setItem('fechouLGPD', 'sim');
});