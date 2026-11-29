class Aluno {
    constructor(nome, idade, curso, notaFinal, genero) {
        this.nome = nome;
        this.idade = idade;
        this.curso = curso;
        this.notaFinal = notaFinal;
        this.genero = genero;
    }

    isAprovado() {
        return this.notaFinal >= 7;
    }

    toString() {
        return `Nome: ${this.nome} | Idade: ${this.idade} | Curso: ${this.curso} | Nota Final: ${this.notaFinal} | Sexo: ${this.genero}`;
    }
}

class PessoaController {
    constructor() {
        this.pessoas = [];
        this.indiceEdicao = null;
        this.formulario = document.getElementById("formCadastro");
        this.init();
    }

    init() {
        this.formulario.addEventListener("submit", (evento) => this.salvar(evento));
        document.getElementById("btnCancelarEdicao").addEventListener("click", () => this.cancelarEdicao());
        document.getElementById("btnBuscarAlunos").addEventListener("click", () => this.buscarAlunos());
        this.buscarAlunos();
    }

    salvar(evento) {
        evento.preventDefault();// Impede o envio do formulário e o recarregamento da página

        if (!this.formulario.reportValidity()) {// Verifica se o formulário é válido
            return;
        }

        const nome = document.getElementById("nome").value.trim();
        const idade = document.getElementById("idade").valueAsNumber;
        const curso = document.getElementById("curso").value;
        const notaFinal = document.getElementById("nota").valueAsNumber;
        const genero = this.formulario.querySelector('input[name="sexo"]:checked').value;
        const aluno = new Aluno(nome, idade, curso, notaFinal, genero);

        if (this.indiceEdicao === null) {
            this.pessoas.push(aluno);
            console.log("Aluno cadastrado:", aluno.toString());
        } else {
            this.pessoas[this.indiceEdicao] = aluno;
            console.log("Aluno atualizado:", aluno.toString());
        }
        console.log(this.pessoas);
        this.buscarAlunos();
        this.cancelarEdicao();
    }
    buscarAlunos() {
        const lista = document.getElementById("listaAlunos");
        const status = document.getElementById("statusConsulta");
        lista.replaceChildren();

        this.pessoas.forEach((aluno, indice) => {
            const linha = document.createElement("tr");
            for (const campo of ["nome", "idade", "curso", "notaFinal", "genero"]) {
                const celula = document.createElement("td");
                celula.textContent = aluno[campo];
                linha.appendChild(celula);
            }
            const situacao = document.createElement("td");
            const aprovado = aluno.isAprovado();
            situacao.textContent = aprovado ? "Aprovado" : "Reprovado";
            situacao.className = aprovado ? "text-success fw-bold" : "text-danger fw-bold";
            linha.appendChild(situacao);

            const acoes = document.createElement("td");
            const grupo = document.createElement("div");
            grupo.className = "d-flex gap-2";
            for (const acao of ["Editar", "Excluir"]) {
                const botao = document.createElement("button");
                botao.type = "button";
                botao.textContent = acao;
                botao.className = acao === "Editar" ? "btn btn-outline-primary btn-sm" : "btn btn-outline-danger btn-sm";
                botao.setAttribute("aria-label", `${acao} ${aluno.nome}`);
                botao.addEventListener("click", () => acao === "Editar" ? this.editar(indice) : this.excluir(indice));
                grupo.appendChild(botao);
            }
            acoes.appendChild(grupo);
            linha.appendChild(acoes);
            lista.appendChild(linha);
        });

        status.textContent = this.pessoas.length === 0
            ? "Nenhum aluno cadastrado nesta página."
            : `${this.pessoas.length} aluno(s) encontrado(s).`;
        this.atualizarRelatorios();
    }
    editar(indice) {
        const aluno = this.pessoas[indice];
        this.indiceEdicao = indice;
        console.log("Editando aluno:", aluno.toString());
        for (const campo of ["nome", "idade", "curso"]) {
            document.getElementById(campo).value = aluno[campo];
        }
        document.getElementById("nota").value = aluno.notaFinal;
        for (const radio of this.formulario.querySelectorAll('input[name="sexo"]')) {
            radio.checked = radio.value === aluno.genero;
        }
        document.getElementById("btnCadastrar").textContent = "Salvar alterações";
        document.getElementById("btnCancelarEdicao").hidden = false;
        document.getElementById("nome").focus();
    }

    excluir(indice) {
        const aluno = this.pessoas[indice];
        this.pessoas.splice(indice, 1);
        console.log("Aluno excluído:", aluno.toString());
        if (this.indiceEdicao === indice) {
            this.cancelarEdicao();
        } else if (this.indiceEdicao !== null && indice < this.indiceEdicao) {
            this.indiceEdicao--;
        }
        this.buscarAlunos();
    }

    cancelarEdicao() {
        this.indiceEdicao = null;
        this.formulario.reset();
        document.getElementById("btnCadastrar").textContent = "Cadastrar";
        document.getElementById("btnCancelarEdicao").hidden = true;
    }
    atualizarRelatorios() {
        const aprovados = this.pessoas.filter((aluno) => aluno.isAprovado());
        this.preencherLista("listaAprovados", aprovados.map((aluno) => `${aluno.nome} — Nota: ${aluno.notaFinal}`));

        const quantidade = this.pessoas.length;
        const somaNotas = this.pessoas.reduce((soma, aluno) => soma + aluno.notaFinal, 0);
        const somaIdades = this.pessoas.reduce((soma, aluno) => soma + aluno.idade, 0);
        document.getElementById("mediaNotas").textContent = quantidade === 0
            ? "—" : (somaNotas / quantidade).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        document.getElementById("mediaIdades").textContent = quantidade === 0
            ? "—" : (somaIdades / quantidade).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

        const nomes = this.pessoas.map((aluno) => aluno.nome)
            .sort((a, b) => a.localeCompare(b, "pt-BR"));
        this.preencherLista("nomesOrdenados", nomes);

        const porCurso = this.pessoas.reduce((contagem, aluno) => {
            contagem.set(aluno.curso, (contagem.get(aluno.curso) || 0) + 1);
            return contagem;
        }, new Map());
        const cursos = Array.from(porCurso, ([curso, total]) => `${curso}: ${total}`);
        this.preencherLista("quantidadePorCurso", cursos);
    }

    preencherLista(id, itens) {
        const lista = document.getElementById(id);
        lista.replaceChildren();
        if (itens.length === 0) {
            itens = ["Nenhum aluno para exibir."];
        }
        itens.forEach((texto) => {
            const item = document.createElement("li");
            item.textContent = texto;
            lista.appendChild(item);
        });
    }
}

new PessoaController();