async function carregarAnalises(){
    const token = localStorage.getItem("token");

    if(!token) {
    window.location.href = "login.html"
        return
    }

    let seletorMes = document.getElementById("mesConsulta");
    if (!seletorMes.value) {
        const hoje = new Date();
        seletorMes.value = `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, "0")}`;
    }
    const dataMensal = seletorMes.value;
    const [ano, mes] = dataMensal.split("-").map(Number);
    const proximoMes = new Date(ano, mes, 1);
    const dataFinal = `${proximoMes.getFullYear()}-${String(proximoMes.getMonth() + 1).padStart(2, "0")}-01`;
    const response = await fetch(`http://127.0.0.1:5001/api/classificacao?data_inicial=${dataMensal}-01&data_final=${dataFinal}`, {
        method: "GET",
        headers: {
            "Authorization": `Bearer ${token}`
        }
    });

    console.log(response)

    if (response.status === 401) {
        localStorage.removeItem("token");
        window.location.href = "login.html";
        return
    }

    const dados = await response.json();

    atualizarAnalises(dados);

    }

    function atualizarAnalises(dados) {

        const ranking = [...dados.registro].sort(
        (a, b) => Number(b.media_clareza) - Number(a.media_clareza)
        );

        console.log(ranking);

        const registro = Object.fromEntries(
        dados.registro.map(item => [item.contemplado, item])
        );
        console.log(dados);

        const gMediaClareza = Number(registro["Gisele Luzmar"]?.media_clareza ?? 0);
        const gMediaConhecimento = Number(registro["Gisele Luzmar"]?.media_conhecimento ?? 0);
        const gMediaEmpatia = Number(registro["Gisele Luzmar"]?.media_empatia ?? 0);
        const gMediaResolucao = Number(registro["Gisele Luzmar"]?.media_resolucao ?? 0);
        const gMediaSaudacao = Number(registro["Gisele Luzmar"]?.media_saudacao ?? 0);
        
        // Inaiara
        const iMediaClareza = Number(registro["Inaiara Romero Paz"]?.media_clareza ?? 0);
        const iMediaConhecimento = Number(registro["Inaiara Romero Paz"]?.media_conhecimento ?? 0);
        const iMediaEmpatia = Number(registro["Inaiara Romero Paz"]?.media_empatia ?? 0);
        const iMediaResolucao = Number(registro["Inaiara Romero Paz"]?.media_resolucao ?? 0);
        const iMediaSaudacao = Number(registro["Inaiara Romero Paz"]?.media_saudacao ?? 0); 

        const gTotal = (
            gMediaClareza +
            gMediaEmpatia + 
            gMediaConhecimento + 
            gMediaResolucao +
            gMediaSaudacao 
        ) / 5;

        const iTotal = (
            iMediaClareza + 
            iMediaConhecimento + 
            iMediaEmpatia + 
            iMediaResolucao + 
            iMediaSaudacao
        ) / 5;

        const wMediaClareza = Number(registro["WELLINGTON ALVES"]?.media_clareza ?? 0);
        const wMediaConhecimento = Number(registro["WELLINGTON ALVES"]?.media_conhecimento ?? 0);
        const wMediaEmpatia = Number(registro["WELLINGTON ALVES"]?.media_empatia ?? 0);
        const wMediaSaudacao = Number(registro["WELLINGTON ALVES"]?.media_saudacao?? 0);
        const wMediaResolucao = Number(registro["WELLINGTON ALVES"]?.media_resolucao ?? 0);   
        
        const wTotal = (
            wMediaClareza + 
            wMediaConhecimento + 
            wMediaEmpatia + 
            wMediaSaudacao + 
            wMediaResolucao 
        ) / 5;

        // Dara Captura
        const dMediaClareza = Number(registro["Dara Cristina"]?.media_clareza ?? 0);
        const dMediaConhecimento = Number(registro["Dara Cristina"]?.media_conhecimento ?? 0);
        const dMediaEmpatia = Number(registro["Dara Cristina"]?.media_empatia ?? 0);
        const dMediaSaudacao = Number(registro["Dara Cristina"]?.media_saudacao ?? 0);
        const dMediaResolucao = Number(registro["Dara Cristina"]?.media_resolucao ?? 0);
        
        const dTotal = (
            dMediaClareza + 
            dMediaConhecimento + 
            dMediaEmpatia +
            dMediaSaudacao +
            dMediaResolucao 
        ) / 5;

        Number(dTotal);

        console.log(`Valor da média total Dara: ${gTotal}`);     
        
        // Capturando campos do Roberto
        const RMediaClareza = Number(registro["Roberto Santos"]?.media_clareza ?? 0);
        const RMediaConhecimento = Number(registro["Roberto Santos"]?.media_conhecimento ?? 0);
        const RMediaEmpatia = Number(registro["Roberto Santos"]?.media_empatia ?? 0);
        const RSaudacao = Number(registro["Roberto Santos"]?.media_saudacao?? 0);
        const RResolucao = Number(registro["Roberto Santos"]?.media_resolucao ?? 0);

        // Calculando média das notas do Roberto
        const Rtotal = (
            RMediaClareza + 
            RMediaConhecimento +
            RMediaEmpatia +
            RSaudacao + 
            RResolucao
        ) / 5;
        
        // Bárbara Aparecyda Captura
        const BMediaClareza = Number(registro["Barbara Aparecyda"]?.media_clareza ?? 0).toFixed(2);
        const BmediaConhecimento = Number(registro["Barbara Aparecyda"]?.media_conhecimento ?? 0).toFixed(2);
        const BmediaEmpatia = Number(registro["Barbara Aparecyda"]?.media_empatia ?? 0).toFixed(2);
        const BmediaSaudacao = Number(registro["Barbara Aparecyda"]?.media_saudacao ?? 0).toFixed(2);
        const BmediaResolucao = Number(registro["Barbara Aparecyda"]?.media_resolucao ?? 0).toFixed(2);

        // Inaiara Romero
        document.getElementById("mediaClareza7").innerText = iMediaClareza.toFixed(2);
        document.getElementById("mediaSaudacao7").innerText = iMediaSaudacao.toFixed(2);
        document.getElementById("mediaConhecimento7").innerText = iMediaConhecimento.toFixed(2);
        document.getElementById("mediaEmpatia7").innerText = iMediaEmpatia.toFixed(2);
        document.getElementById("mediaResolucao7").innerText = iMediaResolucao.toFixed(2);
        document.getElementById("totalInaiara").innerText = iTotal.toFixed(2);


        // Tranformando em Number
        const BNMediaClareza = Number(BMediaClareza);
        const BNmediaConhecimento = Number(BmediaConhecimento);
        const BNmediaEmpatia = Number(BmediaEmpatia);
        const BNmediaSaudacao = Number(BmediaSaudacao);
        const BNmediaResolucao = Number(BmediaResolucao);

        // Calculando média das notas da Bruna
        const Btotal = (
            BNMediaClareza +
            BNmediaConhecimento + 
            BNmediaEmpatia + 
            BNmediaSaudacao +
            BNmediaResolucao
        ) / 5;
        
        const BtotalFormatado = Btotal.toFixed(1);

        // Matheus captura
        const mMediaClareza = Number(registro["Matheus Moura"]?.media_clareza ?? 0);
        const mMediaEmpatia = Number(registro["Matheus Moura"]?.media_empatia ?? 0);
        const mMediaConhecimento = Number(registro["Matheus Moura"]?.media_conhecimento ?? 0);
        const mMediaResolucao = Number(registro["Matheus Moura"]?.media_resolucao ?? 0);
        const mMediaSaudacao = Number(registro["Matheus Moura"]?.media_saudacao ?? 0);

        // Bruna captura
        const BrunaMediaClareza = Number(registro["Bruna Quaresma"]?.media_clareza ?? 0);
        const BrunaMediaEmpatia = Number(registro["Bruna Quaresma"]?.media_empatia ?? 0);
        const BrunaMediaConhecimento = Number(registro["Bruna Quaresma"]?.media_conhecimento ?? 0);
        const BrunaMediaResolucao = Number(registro["Bruna Quaresma"]?.media_resolucao ?? 0);
        const BrunaMediaSaudacao = Number(registro["Bruna Quaresma"]?.media_saudacao ?? 0);

        const BrunaTotal = (
            BrunaMediaClareza +
            BrunaMediaEmpatia + 
            BrunaMediaConhecimento + 
            BrunaMediaResolucao + 
            BrunaMediaSaudacao 
        ) / 5;

        const mTotal = (
            mMediaClareza +
            mMediaEmpatia +
            mMediaConhecimento +
            mMediaResolucao +
            mMediaSaudacao
        ) / 5; 

        console.log(mMediaClareza, mMediaEmpatia, mMediaConhecimento, mMediaResolucao, mMediaSaudacao, mTotal);

        // Jessica Freitas captura
        const JMediaClareza = Number(registro["Jessica Freitas"]?.media_clareza ?? 0).toFixed(2);
        const JmediaConhecimento = Number(registro["Jessica Freitas"]?.media_conhecimento ?? 0).toFixed(2);
        const JmediaEmpatia = Number(registro["Jessica Freitas"]?.media_empatia ?? 0).toFixed(2);
        const JmediaSaudacao = Number(registro["Jessica Freitas"]?.media_saudacao ?? 0).toFixed(2);
        const JmediaResolucao = Number(registro["Jessica Freitas"]?.media_resolucao ?? 0).toFixed(2);
        const Jnome = registro["Jessica Freitas"]?.contemplado ?? 0;

        //Transformando em Number Jessica
        const JNMediaClareza = Number(JMediaClareza);
        const JNmediaConhecimento = Number(JmediaConhecimento);
        const JNmediaEmpatia = Number(JmediaEmpatia);
        const JNmediaSaudacao = Number(JmediaSaudacao);
        const JNmediaResolucao = Number(JmediaResolucao);
        
        const Jtotal = (
            JNMediaClareza + 
            JNmediaConhecimento + 
            JNmediaEmpatia + 
            JNmediaSaudacao + 
            JNmediaResolucao
        ) / 5;

        const tMediaClareza = Number(registro["Thamires Surreição"]?.media_clareza ?? 0);
        const tMediaConhecimento = Number(registro["Thamires Surreição"]?.media_conhecimento ?? 0);
        const tMediaEmpatia = Number(registro["Thamires Surreição"]?.media_empatia ?? 0);
        const tMediaResolucao = Number(registro["Thamires Surreição"]?.media_resolucao ?? 0);
        const tMediaSaudacao = Number(registro["Thamires Surreição"]?.media_saudacao ?? 0);         

        const tTotal = (
            tMediaClareza +
            tMediaConhecimento + 
            tMediaEmpatia + 
            tMediaResolucao + 
            tMediaSaudacao
        ) / 5;   

        /* Valdeilson Captura da rotas
        const VMediaClareza = Number(registro["Valdeilson Neves"]?.media_clareza ?? 0).toFixed(2);
        const VmediaConhecimento = Number(registro["Valdeilson Neves"]?.media_conhecimento ?? 0).toFixed(2);
        const VmediaEmpatia = Number(registro["Valdeilson Neves"]?.media_empatia ?? 0).toFixed(2);
        const VmediaSaudacao = Number(registro["Valdeilson Neves"]?.media_saudacao ?? 0).toFixed(2);
        const VmediaResolucao = Number(registro["Valdeilson Neves"]?.media_resolucao ?? 0).toFixed(2);
        */
        const NmMediaClareza = Number(mMediaClareza);
        Number(mMediaConhecimento);
        Number(mMediaEmpatia);
        Number(mMediaResolucao);
        Number(mMediaSaudacao);
        Number(mTotal);

        /* Tranformando em Number
        const VNMediaClareza = Number(VMediaClareza);
        const VNmediaConhecimento = Number(VmediaConhecimento);
        const VNmediaEmpatia = Number(VmediaEmpatia);
        const VNmediaSaudacao = Number(VmediaSaudacao);
        const VNmediaResolucao = Number(VmediaResolucao);
        
        Calculo do total Valdeilson
        const Vtotal = (
            VNMediaClareza +
            VNmediaConhecimento +
            VNmediaEmpatia +
            VNmediaSaudacao +
            VNmediaResolucao
        ) / 5;
        
        const NVtotal = Vtotal.toFixed(2);
        */
        
        // Thamires Romero
        document.getElementById("mediaClareza11").innerText = gMediaClareza.toFixed(2);
        document.getElementById("mediaSaudacao11").innerText = gMediaSaudacao.toFixed(2);
        document.getElementById("mediaConhecimento11").innerText = gMediaConhecimento.toFixed(2);
        document.getElementById("mediaEmpatia11").innerText = gMediaEmpatia.toFixed(2);
        document.getElementById("mediaResolucao11").innerText = gMediaResolucao.toFixed(2);
        document.getElementById("totalGisele").innerText = gTotal.toFixed(2);

        // Thamires Romero
        document.getElementById("mediaClareza8").innerText = tMediaClareza.toFixed(2);
        document.getElementById("mediaSaudacao8").innerText = tMediaSaudacao.toFixed(2);
        document.getElementById("mediaConhecimento8").innerText = tMediaConhecimento.toFixed(2);
        document.getElementById("mediaEmpatia8").innerText = tMediaEmpatia.toFixed(2);
        document.getElementById("mediaResolucao8").innerText = tMediaResolucao.toFixed(2);
        document.getElementById("totalThamires").innerText = tTotal.toFixed(2);

        // Wellington 
        document.getElementById("mediaClareza10").innerText = dMediaClareza;
        document.getElementById("mediaSaudacao10").innerText = dMediaSaudacao;
        document.getElementById("mediaConhecimento10").innerText = dMediaConhecimento;
        document.getElementById("mediaEmpatia10").innerText = dMediaEmpatia;
        document.getElementById("mediaResolucao10").innerText = dMediaResolucao;
        document.getElementById("totalDara").innerText = dTotal.toFixed(2);

        // Dara
        document.getElementById("mediaClareza9").innerText = wMediaClareza.toFixed(2);
        document.getElementById("mediaSaudacao9").innerText = wMediaSaudacao.toFixed(2);
        document.getElementById("mediaConhecimento9").innerText = wMediaConhecimento.toFixed(2);
        document.getElementById("mediaEmpatia9").innerText = wMediaEmpatia.toFixed(2);
        document.getElementById("mediaResolucao9").innerText = wMediaResolucao.toFixed(2);
        document.getElementById("totalWellington").innerText = wTotal.toFixed(2);


        // Roberto inserindo métricas
        document.getElementById("mediaClareza6").innerText = RMediaClareza.toFixed(2);
        document.getElementById("mediaSaudacao6").innerText = RSaudacao.toFixed(2);
        document.getElementById("mediaConhecimento6").innerText = RMediaConhecimento.toFixed(2);
        document.getElementById("mediaEmpatia6").innerText = RMediaEmpatia.toFixed(2);
        document.getElementById("mediaResolucao6").innerText = RResolucao.toFixed(2);
        document.getElementById("totalRoberto").innerText = Rtotal.toFixed(2);

        // Bárbara inserindo métricas
        document.getElementById("mediaClareza").innerText = BMediaClareza;
        document.getElementById("mediaSaudacao").innerText = BmediaSaudacao;
        document.getElementById("mediaConhecimento").innerText =  BmediaConhecimento;
        document.getElementById("media_empatia").innerText = BmediaEmpatia;
        document.getElementById("mediaResolucao").innerText = BmediaResolucao;
        document.getElementById("totalBarbara").innerText = BtotalFormatado;

        /* Valdeilson inserindo métricas
        document.getElementById("mediaClareza2").innerText = VMediaClareza;
        document.getElementById("mediaSaudacao2").innerText = VmediaSaudacao;
        document.getElementById("mediaConhecimento2").innerText =  VmediaConhecimento;
        document.getElementById("media_empatia2").innerText = VmediaEmpatia;
        document.getElementById("mediaResolucao2").innerText = VmediaResolucao;
        document.getElementById("totalValdeilson").innerText = NVtotal;
        */
        // Jessica inserindo métricas
        document.getElementById("mediaClareza3").innerText = JMediaClareza;
        document.getElementById("mediaSaudacao3").innerText = JmediaSaudacao;
        document.getElementById("mediaConhecimento3").innerText =  JmediaConhecimento;
        document.getElementById("media_empatia3").innerText = JmediaEmpatia;
        document.getElementById("mediaResolucao3").innerText = JmediaResolucao;
        document.getElementById("totalJessica").innerText = Jtotal.toFixed(2);

        // Matheus inserindo métricas
        document.getElementById("mediaClareza4").innerText = NmMediaClareza;
        document.getElementById("mediaSaudacao4").innerText = mMediaSaudacao;
        document.getElementById("mediaConhecimento4").innerText = mMediaConhecimento;
        document.getElementById("mediaEmpatia4").innerText = mMediaEmpatia;
        document.getElementById("mediaResolucao4").innerText = mMediaResolucao;
        document.getElementById("mediaEmpatia4").innerText = mMediaEmpatia;
        document.getElementById("totalMatheus").innerText = mTotal.toFixed(2);

        // Bruna Quaresma inserindo métricas
        document.getElementById("mediaClareza5").innerText  = BrunaMediaClareza;
        document.getElementById("mediaSaudacao5").innerText = BrunaMediaSaudacao;
        document.getElementById("mediaConhecimento5").innerText = BrunaMediaConhecimento;
        document.getElementById("mediaEmpatia5").innerText = BrunaMediaEmpatia;
        document.getElementById("mediaResolucao5").innerText = BrunaMediaResolucao;
        document.getElementById("totalBruna").innerText = BrunaTotal.toFixed(2);
        
        const ctx = document.getElementById("graficoQualidade");

        const saudacao = BmediaSaudacao;
        const clareza = BMediaClareza;
        const conhecimento = BmediaConhecimento;
        const resolucao = BmediaResolucao;
        const empatia = BmediaEmpatia;

        // Roberto  atribuindo valor a barra 
        document.getElementById("barraClareza6").style.width = `${RMediaClareza * 10}%`;
        document.getElementById("barraSaudacao6").style.width = `${RSaudacao * 10}%`;
        document.getElementById("barraClareza6").style.width = `${RMediaClareza * 10}%`;
        document.getElementById("barraConhecimento6").style.width = `${RMediaConhecimento * 10}%`;
        document.getElementById("barraResolucao6").style.width = `${RResolucao * 10}%`;
        document.getElementById("barraEmpatia6").style.width = `${RMediaEmpatia * 10}%`;
        document.getElementById("barraTotal6").style.width = `${Rtotal * 10}%`;

        // Barbara atribuindo valor a barra 
        document.getElementById("barraSaudacao").style.width = `${saudacao * 10}%`;
        document.getElementById("barraClareza").style.width = `${clareza * 10}%`;
        document.getElementById("barraConhecimento").style.width = `${conhecimento * 10}%`;
        document.getElementById("barraResolucao").style.width = `${resolucao * 10}%`;
        document.getElementById("barraEmpatia").style.width = `${empatia * 10}%`;
        document.getElementById("barraTotal").style.width = `${Btotal * 10}%`;

        /* Valdeilson atribuindo valor a barra 
        document.getElementById("barraSaudacao2").style.width = `${VmediaSaudacao * 10}%`;
        document.getElementById("barraClareza2").style.width = `${VMediaClareza * 10}%`;
        document.getElementById("barraConhecimento2").style.width = `${VmediaConhecimento * 10}%`;
        document.getElementById("barraResolucao2").style.width = `${VmediaResolucao * 10}%`;
        document.getElementById("barraEmpatia2").style.width = `${VmediaEmpatia * 10}%`;
        document.getElementById("barraTotal2").style.width = `${NVtotal * 10}%`;
        */

        // Jessica atribuindo valor a barra 
        document.getElementById("barraSaudacao3").style.width = `${JmediaSaudacao * 10}%`;
        document.getElementById("barraClareza3").style.width = `${JMediaClareza * 10}%`;
        document.getElementById("barraConhecimento3").style.width = `${JmediaConhecimento * 10}%`;
        document.getElementById("barraResolucao3").style.width = `${JmediaResolucao * 10}%`;
        document.getElementById("barraEmpatia3").style.width = `${JmediaEmpatia * 10}%`;
        document.getElementById("barraTotal3").style.width = `${Jtotal * 10}%`;

        // Matheus atribuindo valor a barra 
        document.getElementById("barraSaudacao4").style.width = `${mMediaSaudacao * 10}%`;
        document.getElementById("barraClareza4").style.width = `${mMediaClareza * 10}%`;
        document.getElementById("barraConhecimento4").style.width = `${mMediaConhecimento * 10}%`;
        document.getElementById("barraResolucao4").style.width = `${mMediaResolucao * 10}%`;
        document.getElementById("barraEmpatia4").style.width = `${mMediaEmpatia * 10}%`;
        document.getElementById("barraTotal4").style.width = `${mTotal * 10}%`;

        // Bruna atribuindo valor a barra 
        document.getElementById("barraClareza5").style.width = `${BrunaMediaClareza * 10}%`;
        document.getElementById("barraSaudacao5").style.width = `${BrunaMediaSaudacao * 10}%`;
        document.getElementById("barraClareza5").style.width = `${BrunaMediaClareza * 10}%`;
        document.getElementById("barraConhecimento5").style.width = `${BrunaMediaConhecimento * 10}%`;
        document.getElementById("barraResolucao5").style.width = `${BrunaMediaResolucao * 10}%`;
        document.getElementById("barraEmpatia5").style.width = `${BrunaMediaEmpatia * 10}%`;
        document.getElementById("barraTotal5").style.width = `${BrunaTotal * 10}%`;

        // Dara Barra 
        document.getElementById("barraClareza10").style.width = `${dMediaClareza * 10}%`;
        document.getElementById("barraSaudacao10").style.width = `${dMediaSaudacao * 10}%`;
        document.getElementById("barraConhecimento10").style.width = `${dMediaConhecimento * 10}%`;
        document.getElementById("barraResolucao10").style.width = `${dMediaResolucao * 10}%`;
        document.getElementById("barraEmpatia10").style.width = `${dMediaEmpatia * 10}%`;
        document.getElementById("barraTotal10").style.width = `${dTotal * 10}%`;

        // Thamires
        document.getElementById("barraClareza8").style.width = `${tMediaClareza * 10}%`;
        document.getElementById("barraSaudacao8").style.width = `${tMediaSaudacao * 10}%`;
        document.getElementById("barraConhecimento8").style.width = `${tMediaConhecimento * 10}%`;
        document.getElementById("barraResolucao8").style.width = `${tMediaResolucao * 10}%`;
        document.getElementById("barraEmpatia8").style.width = `${tMediaEmpatia * 10}%`;
        document.getElementById("barraTotal8").style.width = `${tTotal * 10}%`;

        // Wellington
        document.getElementById("barraClareza9").style.width = `${wMediaClareza * 10}%`;
        document.getElementById("barraSaudacao9").style.width = `${wMediaSaudacao * 10}%`;
        document.getElementById("barraClareza9").style.width = `${wMediaClareza * 10}%`;
        document.getElementById("barraConhecimento9").style.width = `${wMediaConhecimento * 10}%`;
        document.getElementById("barraResolucao9").style.width = `${wMediaResolucao * 10}%`;
        document.getElementById("barraEmpatia9").style.width = `${wMediaEmpatia * 10}%`;
        document.getElementById("barraTotal9").style.width = `${wTotal * 10}%`;

        // Inaiara
        document.getElementById("barraClareza7").style.width = `${iMediaClareza * 10}%`;
        document.getElementById("barraSaudacao7").style.width = `${iMediaSaudacao * 10}%`;
        document.getElementById("barraClareza7").style.width = `${iMediaClareza * 10}%`;
        document.getElementById("barraConhecimento7").style.width = `${iMediaConhecimento * 10}%`;
        document.getElementById("barraResolucao7").style.width = `${iMediaResolucao * 10}%`;
        document.getElementById("barraEmpatia7").style.width = `${iMediaEmpatia * 10}%`;
        document.getElementById("barraTotal7").style.width = `${iTotal * 10}%`;


        // Gisele Barra 
        document.getElementById("barraClareza11").style.width = `${gMediaClareza * 10}%`;
        document.getElementById("barraSaudacao11").style.width = `${gMediaSaudacao * 10}%`;
        document.getElementById("barraConhecimento11").style.width = `${gMediaConhecimento * 10}%`;
        document.getElementById("barraResolucao11").style.width = `${gMediaResolucao * 10}%`;
        document.getElementById("barraEmpatia11").style.width = `${gMediaEmpatia * 10}%`;
        document.getElementById("barraTotal11").style.width = `${gTotal * 10}%`;
        
        // Construção das notas animadas
        if(ctx) {
            new Chart(ctx, {
                type: "bar",

                data: {
                    labels: [
                        BmediaSaudacao,
                        BMediaClareza,
                        BmediaConhecimento,
                        BmediaResolucao,
                        BmediaEmpatia
                    ],

                    datasets: [{
                        label: "Média",
                        data: [
                            8.5,
                            7.8,
                            9.0,
                            8.2,
                            9.5
                        ]
                    }]
                },

                options: {
                    scales: {
                        y: {
                            min: 0,
                            max: 10
                        }
                    }
                }
            });
        }

        //  Lista com média de cada colaborador
       const listaMedias = (dados.registro ?? [])
        .filter(item => item.contemplado && item.contemplado.toLowerCase() !== "null")
        .map(item => ({
          nome: item.contemplado,
          media_total: [
            item.media_clareza,
            item.media_conhecimento,
            item.media_empatia,
            item.media_resolucao,
            item.media_saudacao
        ].reduce((soma, valor) => soma + (Number(valor) || 0), 0) / 5
    }))
        .sort((a, b) => b.media_total - a.media_total);

        console.log("Ranking:", listaMedias);
        
        console.log("dados recebidos:", dados);
        console.log("nomes:", (dados.registro ?? []).map(item => item.contemplado));

        console.log("Lista média:", JSON.stringify(listaMedias, null, 2));

        // Limpa as seis posições
        for (let indice = 1; indice <= 11; indice++) {
            document.getElementById(`nome${indice}`).innerText = "";
            document.getElementById(`pontuacao${indice}`).innerText = "";
        }

        // Preenche com os resultados recebidos
        for (let chave = 0; chave < Math.min(listaMedias.length, 11); chave++) {
            const indice = chave + 1;
            document.getElementById(`nome${indice}`).innerText = listaMedias[chave].nome;
            document.getElementById(`pontuacao${indice}`).innerText =
                Number(listaMedias[chave].media_total).toFixed(2);
        }


        // Imprimindo cada colaborador na tela, no ranking selecinado.
        for(let chave = 0; chave < Math.min(listaMedias.length, 11); chave ++) {
            const indice = chave + 1;

            console.log(listaMedias[chave].media_total);
            console.log(listaMedias[chave].nome);

            let nome = document.getElementById(`nome${indice}`);
            nome.innerText = listaMedias[chave].nome;

            let valor = document.getElementById(`pontuacao${indice}`);
            valor.innerText = listaMedias[chave].media_total.toFixed(2);
        }
    }

carregarAnalises();

const botaoMensal = document.getElementById("botaoPesquisar2");

botaoMensal.addEventListener("click", async function (e) {
    e.preventDefault();

    let dataMensal = document.getElementById("mesConsulta").value;
    console.log(dataMensal);

    if (!dataMensal) return;

    const [ano, mes] = dataMensal.split("-").map(Number);
    const proximoMes = new Date(ano, mes, 1);
    const dataFinal = `${proximoMes.getFullYear()}-${String(proximoMes.getMonth() + 1).padStart(2, "0")}-01`;
    const dataSelecionada = new Date(ano, mes - 1, 1);
    const nomeMes =  dataSelecionada.toLocaleDateString("pt-BR", {
    month: "long"
    });

    const token = localStorage.getItem("token");

    if(!token){
        window.location.href = "login.html";
        return
    };

    const response = await fetch(`http://127.0.0.1:5001/api/classificacao?data_inicial=${dataMensal}-01&data_final=${dataFinal}`, {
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

    const novoRankingNome = document.getElementById("Total1");
    novoRankingNome.textContent = `Ranking do mês | ${nomeMes}`;


    atualizarAnalises(dados);

})
