console.log("Js carregado!");

//Cotação dia
const USD = 5.60;
const EUR = 6.25;
const GBR = 7.25;

// Obtendo os elementos do formulário 
const form = document.querySelector("form");
const amount = document.querySelector("#amount");
const currency = document.querySelector("#currency");
const footer = document.querySelector("main footer");
const description = document.querySelector("#description");
const calc = document.querySelector("#result")
// Manipulando o unput amount para receber apenas números 
amount.addEventListener("input", ()=>{

    const hasCharactersRegex = /\D+/g ;

    amount.value = amount.value.replace(hasCharactersRegex,"");
})


//Estamos capturando o evento de Submit(enviar) do formulário
form.onsubmit = (event) =>{
    event.preventDefault();
    
    switch(currency.value){

        case "USD":
            convertCurrency(amount.value, USD, "US$" );
        break

        case "EUR":
            convertCurrency(amount.value, EUR, "€");
        break

        case "GBR":
            convertCurrency(amount.value, GBR, "£");
        break
    }
    
}

// Função para converter a moeda.
function convertCurrency(amount, price, symbol){

    try {
        //Mudamos a mensagem da Spam description
        description.textContent = `${symbol} 1 = ${formatCurrencyBRL(price)}`;


        let total =(amount * price); 
        total = formatCurrencyBRL(total).replace("R$","");

        

        //Exibir o resultado total 
        calc.textContent = `${total} Reais `;

        //Estamos adicionando uma class dentro do footer
        footer.classList.add("show-result");
    } catch (error) {
        console.log(error);

    }
}

//Formarta a moeda em real brasileiro
function formatCurrencyBRL(value){

    return Number(value).toLocaleString("pt-br", {
        style:"currency",
        currency:"BRL",
   
    })

}

