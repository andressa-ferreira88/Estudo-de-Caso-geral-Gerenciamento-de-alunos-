# Estudo-de-Caso-geral-Gerenciamento-de-alunos-
Trabalho tecnologia e construção de software 
# Dev Tech Academy — Gerenciamento de Alunos

Projeto desenvolvido para a disciplina de Tecnologia e Construção de Software, com base no estudo de caso de gerenciamento de alunos da escola fictícia Dev Tech Academy.

O sistema permite cadastrar, consultar, editar e excluir alunos, além de apresentar relatórios calculados a partir dos registros cadastrados.

## Tecnologias utilizadas

- HTML5
- JavaScript
- Bootstrap
- Docker
- Nginx

## Funcionalidades

### Gerenciamento de alunos

- Cadastro com nome, idade, curso, nota final e sexo.
- Exibição dos registros em uma tabela.
- Edição dos dados cadastrados.
- Cancelamento de edição.
- Exclusão de alunos.
- Identificação de alunos aprovados e reprovados.

O aluno é considerado aprovado quando sua nota final é maior ou igual a 7.

### Relatórios

Os relatórios são atualizados automaticamente após o cadastro, a edição ou a exclusão de alunos:

- Lista de alunos aprovados.
- Média das notas finais.
- Média das idades.
- Nomes dos alunos em ordem alfabética.
- Quantidade de alunos por curso.

### Página de cursos

Apresenta os cursos de JavaScript, Python e Java, além de conteúdos adicionais sobre Hipótese de Riemann, Equação de Navier-Stokes e Conjectura de Poincaré.

Os links “Vamos aprender” são demonstrativos e ainda não direcionam para conteúdos.

## Conceitos aplicados

- Manipulação do DOM.
- Eventos com `addEventListener`.
- Funções anônimas e arrow functions.
- Programação orientada a objetos.
- Array de objetos.
- Métodos `filter`, `map`, `reduce`, `sort` e `forEach`.
- Renderização dinâmica de tabelas e relatórios.

A classe `Aluno` contém os atributos de cada registro, um construtor e os métodos:

- `isAprovado()`: verifica se a nota final é maior ou igual a 7.
- `toString()`: retorna os dados do aluno em formato de texto.

A classe `PessoaController` gerencia o formulário, os registros, a tabela e os relatórios.

## Estrutura do projeto

- `index.html`: formulário, tabela de alunos e relatórios.
- `cursos.html`: apresentação dos cursos.
- `js/cadastro.js`: classes e lógica do gerenciamento de alunos.
- `js/teste.js`: exemplos de estudo de JavaScript, não utilizados pelas páginas.
- `js/`: arquivos JavaScript e dependências do Bootstrap.
- `css/`: arquivos de estilo do Bootstrap.
- `img/`: imagens e ícone utilizados nas páginas.
- `dockerfile`: configuração da imagem Docker com Nginx.

## Como executar

### Clonar o repositório

```bash
git clone https://github.com/andressa-ferreira88/Estudo-de-Caso-geral-Gerenciamento-de-alunos-.git
cd Estudo-de-Caso-geral-Gerenciamento-de-alunos-
```

### Executar com Docker

É necessário ter o Docker instalado e em execução.

Na pasta do projeto, construa a imagem:

```bash
docker build -f dockerfile -t devtech-academy .
```

Inicie o container:

```bash
docker run --rm --name devtech-academy -p 8080:80 devtech-academy
```

Acesse no navegador:

```text
http://localhost:8080
```


Os registros são armazenados em memória, em um array de objetos, conforme solicitado no estudo de caso.

Não há banco de dados nem persistência em armazenamento local. Ao recarregar a página ou navegar para outra página, os registros cadastrados são perdidos.

## Autora

**Andressa Ferreira**

