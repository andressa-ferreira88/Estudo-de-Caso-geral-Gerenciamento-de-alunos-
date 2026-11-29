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
        const nota = document.getElementById("nota").valueAsNumber;
        const genero = this.formulario.querySelector('input[name="sexo"]:checked').value;
        const pessoa = { nome, idade, curso, nota, genero };// Cria um objeto pessoa com os valores do formulário

        if (this.indiceEdicao === null) {
            this.pessoas.push(pessoa);
        } else {
            this.pessoas[this.indiceEdicao] = pessoa;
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
            for (const campo of ["nome", "idade", "curso", "nota", "genero"]) {
                const celula = document.createElement("td");
                celula.textContent = aluno[campo];
                linha.appendChild(celula);
            }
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
    }
    editar(indice) {
        const aluno = this.pessoas[indice];
        this.indiceEdicao = indice;
        for (const campo of ["nome", "idade", "curso", "nota"]) {
            document.getElementById(campo).value = aluno[campo];
        }
        for (const radio of this.formulario.querySelectorAll('input[name="sexo"]')) {
            radio.checked = radio.value === aluno.genero;
        }
        document.getElementById("btnCadastrar").textContent = "Salvar alterações";
        document.getElementById("btnCancelarEdicao").hidden = false;
        document.getElementById("nome").focus();
    }

    excluir(indice) {
        this.pessoas.splice(indice, 1);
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
}

new PessoaController();