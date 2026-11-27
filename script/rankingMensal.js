const botaoMensal = document.getElementById("botaoPesquisar2");

async function carregarAnalisesMensais() {
    
    const token = localStorage.getItem("token");

    if(!token){
        window.location.href = "login.html";
        return
    };

    console.log(token);

}

carregarAnalisesMensais();  

botaoMensal.addEventListener("click", async function (e) {
    e.preventDefault();


    const dataMensal = document.getElementById("mesConsuta").value.trim();
    console.log(dataMensal);

    const token = localStorage.getItem("token");

    if(!token){
        window.location.href = "login.html";
        return
    };

    const response = await fetch(`http://127.0.0.1:5001/api/classificacao`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
           "Authorization": `Bearer ${token}`
        }
   });

    console.log(response);

    if (response.status === 401) {
        localStorage.removeItem("token");
        window.location.href = "login.html";
        return
    }

    const dados = await response.json();

    console.log(dados);

})
