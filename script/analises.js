function verificarAutenticacao() {
    const token = localStorage.getItem("token");

    if (!token) {
        window.location.href = "login.html";
        return;
    }

    return true
}

verificarAutenticacao();

const camposDetalhe = [
    ["id", "ID"],
    ["identificador_unico", "Identificador"],
    ["data", "Data"],
    ["canal", "Canal"],
    ["contemplado", "Contemplado"],
    ["beneficiario", "Beneficiário"],
    ["numero", "Número"],
    ["saudacao", "Saudação"],
    ["clareza", "Clareza"],
    ["conhecimento", "Conhecimento"],
    ["resolucao", "Resolução"],
    ["empatia", "Empatia"],
    ["score_qualidade", "Score de qualidade"],
    ["risco_processo", "Risco do processo"],
    ["resolvido", "Resolvido"],
    ["reincidencia", "Reincidência"],
    ["observacoes", "Observações"],
    ["acao_gerencial", "Ação gerencial"],
    ["criado_em", "Criado em"]
];

const corpoTabela = document.querySelector("#tabelaAvaliacoes tbody");
const mensagem = document.getElementById("mensagem");

const modal = new bootstrap.Modal(
    document.getElementById("detalheModal")
);

let registros = [];
const selecionadas = new Set();
const seletorTodas = document.getElementById("selecionarTodas");
const botaoBaixarExcel = document.getElementById("botaoBaixarExcel");
const contadorSelecionadas = document.getElementById("contadorSelecionadas");


function texto(valor) {
    return valor === null ||
        valor === undefined ||
        valor === ""
        ? "—"
        : String(valor);
}


function escapeHtml(valor) {
    return texto(valor).replace(
        /[&<>'"]/g,
        char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            "'": "&#39;",
            '"': "&quot;"
        })[char]
    );
}


function formatarData(valor) {
    return valor
        ? new Date(valor).toLocaleString("pt-BR")
        : "—";
}


document
    .getElementById("filtroAvaliacoes")
    .addEventListener("submit", async (event) => {

        event.preventDefault();

        const inicial = document.getElementById("dataInicial").value;
        const final = document.getElementById("dataFinal").value;
        const botao = document.getElementById("botaoPesquisar");
        const token = localStorage.getItem("token");

        if (!token) {
            window.location.href = "login.html";
            return;
        }

        mensagem.className = "message";


        if (inicial > final) {
            mensagem.textContent =
                "A data inicial não pode ser maior que a data final.";

            mensagem.classList.add("error");

            return;
        }


        botao.disabled = true;
        mensagem.textContent = "Consultando avaliações...";


        try {

            const resposta = await fetch(
                `http://127.0.0.1:5001/api/avaliacoes?data_inicial=${encodeURIComponent(inicial)}&data_final=${encodeURIComponent(final)}`,
            {
                method: "GET",
                headers: {
                    "Authorization": `Bearer ${token}`
                    }
                }
            );


            const tipoConteudo = resposta.headers.get("content-type") || "";

            if (!tipoConteudo.includes("application/json")) {
                throw new Error(
                    `A API retornou uma resposta inválida (HTTP ${resposta.status}). ` +
                    "Verifique se o backend de avaliações está em execução na porta 5001."
                );
            }

            const dados = await resposta.json();
            console.log(dados);

            
            // Token inválido ou expirado
            if (resposta.status === 401) {
            
                localStorage.removeItem("token");
            
                window.location.href = "login.html";
            
                return;
            }


            if (!resposta.ok) {
                throw new Error(
                    dados.error ||
                    "Não foi possível consultar as avaliações."
                );
            }


            registros = dados.registros || [];
            selecionadas.clear();

            renderizarTabela();


            mensagem.textContent =
                `${registros.length} avaliação(ões) encontrada(s).`;

        } catch (erro) {

            corpoTabela.innerHTML = `
                <tr>
                    <td colspan="9" class="empty-state">
                        Não foi possível carregar os resultados.
                    </td>
                </tr>
            `;

            mensagem.textContent = erro.message;
            mensagem.classList.add("error");

        } finally {

            botao.disabled = false;

        }

    });


function renderizarTabela() {

    if (!registros.length) {

        corpoTabela.innerHTML = `
            <tr>
                <td colspan="9" class="empty-state">
                    Nenhuma avaliação encontrada para o período informado.
                </td>
            </tr>
        `;

        seletorTodas.checked = false;
        atualizarEstadoExportacao();

        return;
    }


    corpoTabela.innerHTML = registros
        .map((item, indice) => {

            return `
                <tr>
                    <td><input type="checkbox" class="selecao-avaliacao" data-indice="${indice}" aria-label="Selecionar avaliação ${escapeHtml(item.identificador_unico)}"></td>
                    <td>
                        ${escapeHtml(formatarData(item.data))}
                    </td>

                    <td>
                        ${escapeHtml(item.identificador_unico)}
                    </td>

                    <td>
                        ${escapeHtml(item.canal)}
                    </td>

                    <td>
                        ${escapeHtml(item.contemplado)}
                    </td>

                    <td>
                        ${escapeHtml(item.score_qualidade)}
                    </td>

                    <td>
                        ${escapeHtml(item.risco_processo)}
                    </td>

                    <td>
                        ${escapeHtml(item.resolvido)}
                    </td>

                    <td>
                        <button
                            class="btn btn-sm btn-outline-primary detail-button"
                            data-indice="${indice}"
                        >
                            Ver detalhes
                        </button>
                    </td>
                </tr>
            `;

        })
        .join("");

    seletorTodas.disabled = false;
    seletorTodas.checked = false;
    atualizarEstadoExportacao();
}


corpoTabela.addEventListener("click", event => {

    const botao = event.target.closest(".detail-button");


    if (botao) {

        const indice = botao.dataset.indice;

        mostrarDetalhes(registros[indice]);

    }

});

corpoTabela.addEventListener("change", event => {
    if (!event.target.matches(".selecao-avaliacao")) return;
    const indice = Number(event.target.dataset.indice);
    if (event.target.checked) selecionadas.add(indice);
    else selecionadas.delete(indice);
    seletorTodas.checked = registros.length > 0 && selecionadas.size === registros.length;
    atualizarEstadoExportacao();
});

seletorTodas.addEventListener("change", () => {
    selecionadas.clear();
    if (seletorTodas.checked) registros.forEach((_, indice) => selecionadas.add(indice));
    corpoTabela.querySelectorAll(".selecao-avaliacao").forEach(checkbox => {
        checkbox.checked = seletorTodas.checked;
    });
    atualizarEstadoExportacao();
});

function atualizarEstadoExportacao() {
    contadorSelecionadas.textContent = `${selecionadas.size} avaliação(ões) selecionada(s)`;
    botaoBaixarExcel.disabled = selecionadas.size === 0;
    seletorTodas.disabled = registros.length === 0;
}

botaoBaixarExcel.addEventListener("click", () => {
    if (!selecionadas.size || typeof XLSX === "undefined") {
        mensagem.textContent = "Não foi possível preparar o arquivo Excel.";
        mensagem.classList.add("error");
        return;
    }

    const colunas = [
        ["id", "ID"], ["identificador_unico", "Identificador"], ["data", "Data"],
        ["canal", "Canal"], ["contemplado", "Contemplado"], ["beneficiario", "Beneficiário"],
        ["numero", "Número"], ["saudacao", "Saudação"], ["clareza", "Clareza"],
        ["conhecimento", "Conhecimento"], ["resolucao", "Resolução"], ["empatia", "Empatia"],
        ["score_qualidade", "Score de qualidade"], ["risco_processo", "Risco do processo"],
        ["resolvido", "Resolvido"], ["reincidencia", "Reincidência"], ["observacoes", "Observações"],
        ["acao_gerencial", "Ação gerencial"], ["conversacao", "Conversa"], ["criado_em", "Criado em"]
    ];
    const linhas = Array.from(selecionadas, indice => registros[indice]).filter(Boolean).map(registro =>
        Object.fromEntries(colunas.map(([campo, titulo]) => {
            const valor = registro[campo];
            return [titulo, valor !== null && typeof valor === "object" ? JSON.stringify(valor) : valor ?? ""];
        }))
    );
    const planilha = XLSX.utils.json_to_sheet(linhas);
    const pastaTrabalho = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(pastaTrabalho, planilha, "Avaliações");
    const inicial = document.getElementById("dataInicial").value || "inicio";
    const final = document.getElementById("dataFinal").value || "fim";
    XLSX.writeFile(pastaTrabalho, `avaliacoes_${inicial}_a_${final}.xlsx`);
});


function mostrarDetalhes(item) {

    const detalhes = camposDetalhe
        .map(([campo, titulo]) => {

            const valor = campo.includes("data") ||
                campo === "criado_em"
                ? formatarData(item[campo])
                : item[campo];


            return `
                <div class="detail-item">

                    <strong>
                        ${titulo}
                    </strong>

                    <span>
                        ${escapeHtml(valor)}
                    </span>

                </div>
            `;

        })
        .join("");


    let conversa = item.conversacao;


    if (typeof conversa === "string") {

        try {

            conversa = JSON.parse(conversa);

        } catch (_) {

            // Mantém o valor original caso não seja um JSON válido

        }

    }


    const jsonFormatado =
        typeof conversa === "object" &&
        conversa !== null
            ? JSON.stringify(conversa, null, 2)
            : texto(conversa);


    document.getElementById("detalheConteudo").innerHTML = `

        <div class="detail-grid">
            ${detalhes}
        </div>

        <h3 class="h6 mt-4">
            Conversa
        </h3>

        <pre class="conversation">${escapeHtml(jsonFormatado)}</pre>

    `;


    modal.show();
}
