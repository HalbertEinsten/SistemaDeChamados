ServiceDesk - Sistema de Gerenciamento de Chamados
Este projeto foi desenvolvido como solução para o desafio técnico de nível básico. A aplicação permite realizar o cadastro, a visualização de detalhes, a filtragem e a exclusão de tickets de suporte.

Escolhas de Desenvolvimento e Tecnologias
A organização do projeto e a escolha das ferramentas foram baseadas no bom senso, visando entregar uma aplicação funcional, organizada e fácil de ser executada por qualquer avaliador da equipe.

1. Estrutura com Express e EJS
Como o desafio propõe pensar na produtividade de equipes pequenas e na redução de atrito entre o que é desenvolvido no visual e o que roda por trás, optei por utilizar o Express junto com o EJS para renderizar as páginas.

- Essa abordagem integra o HTML diretamente com a lógica do Node.js. Para um time pequeno, isso evita ter problemas com codigos extensos durante alguma manutenção por exemplo. O fluxo fica simples: o código busca os dados no banco e já os exibe na tela, economizando tempo de configuração.

2. SQLite3 como Banco de Dados
Para guardar as informações dos chamados e dos responsáveis, utilizei o SQLite3.

- Por ser um banco de dados relacional baseado em um arquivo local, ele não exige que o avaliador instale ou configure servidores de banco de dados na sua própria máquina (como MySQL ou Postgres). Na primeira vez que o projeto é iniciado, o próprio sistema cria o arquivo do banco, monta as tabelas e adiciona os dados iniciais de teste.

3. Bootstrap 5
Seguindo a dica de focar na organização sem a necessidade de criar uma identidade visual elaborada do zero, utilizei o Bootstrap 5. Ele permitiu estruturar um painel limpo, funcional e totalmente responsivo de forma ágil.


4. Funcionamento e Regras de Negócio
o sistema foi estruturado da seguinte forma:

    1. Cadastro e Vínculo de Responsáveis
O banco de dados foi modelado de forma relacional, ligando a tabela de chamados à tabela de responsáveis através de um identificador único. Conforme as orientações, a aplicação já inicia com 3 técnicos disponíveis no banco de dados para serem selecionados no formulário.

    2. Distribuição Automática de Chamados
Ao abrir um novo chamado, o usuário tem total liberdade para escolher o responsável de forma manual através da lista de técnicos. Porém, caso prefira, existe a opção de selecionar a atribuição automática.

Critério adotado: Quando a opção automática é escolhida, o sistema executa uma consulta no banco de dados, conta quantos chamados em aberto cada técnico possui no momento e atribui o novo ticket especificamente àquele que estiver com a menor carga de trabalho. Foram considerados como chamados "em aberto" todos os registros com status "Aberto" ou "Em andamento".

    3. Listagem e Filtros
O painel principal (Dashboard) foi pensado para facilitar o dia a dia de quem gerencia os tickets. A listagem conta com um sistema de busca por texto e filtros que funcionam de forma combinada, permitindo que o usuário filtre por um status específico e por um técnico ao mesmo tempo.

5. Instruções para Instalação e Execução

    1. Pré-requisitos
    É necessário ter o Node.js instalado na máquina em ambiente Windows


    2. Abra o terminal na pasta raiz do projeto e execute o comando [ npm install ]. Este comando instalará automaticamente todas as dependências e bibliotecas registradas no projeto (como Express, SQLite3 e a engine EJS):

    3. Ao finalizar abra o navegador e acesse: http://localhost:3000/chamados