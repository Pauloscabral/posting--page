const form = document.querySelector("#chatform");
const inputTitulo = document.querySelector("#titulo");
const mensageText = document.querySelector("#mensagem");
const renderizadorTitMen = document.querySelector('#renderizadorTituloMensagem');

class PacoteBuscador {
    constructor(baseURL) {
        this.baseURL = baseURL;
    }

    post(endpoint, body) {
        return fetch(this.baseURL + endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json; charset=UTF-8" },
            body: JSON.stringify(body)
        }).then(response => {
            if (!response.ok) throw new Error("Erro na rede");
            return response.json();
        });
    }
}

const buscador = new PacoteBuscador("https://jsonplaceholder.typicode.com");

form.addEventListener("submit", event => {
    event.preventDefault();
    
    const data = {
        title: inputTitulo.value,
        body: mensageText.value,
        userId: 1
    };

    buscador.post("/posts", data)
        .then(json => {
            console.log("Retorno da API:", json);
                     
            renderizadorTitMen.innerHTML = `Id ${json.userId}   Título: ${json.title}   Mensagem: ${json.body}`; 
            
            form.reset();
        })
        .catch(erro => console.error("Erro ao postar:", erro));
});