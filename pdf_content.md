--- PAGE 8 ---
TESTE TEÓRICO
3. Qual é o comando SQL utilizado para ordenar os resultados de uma consulta em ordem
ascendente? (Nota: 0,2)
a) ORDER ASC
b) SORT ASC
c) ASCENDING
d) ORDER BY
4. Qual é o comando SQL utilizado para inserir novos dados em uma tabela? (Nota: 0,2)
a) ADD
b) INSERT
c) UPDATE
d) CREATE
5. Qual é o comando SQL utilizado para atualizar dados em uma tabela? (Nota: 0,2)
a) MODIFY
b) UPDATE
c) ALTER
d) SET
Integração de sistemas
1. O que é integração de sistemas? (Nota: 0,2)
a) É um processo de comunicação entre diferentes sistemas de computador para permitir o compartilhamento
de dados e funcionalidades.
b) É um processo de integração de hardware e software em um único sistema de computador.
c) É um processo de otimização do desempenho de um único sistema de computador.
d) É um processo de criação de sistemas de computador a partir do zero.
2. O que significa API (Interface de Programação de Aplicativos) em integração de sistemas? (Nota:
0,2)
a) Uma Arquitetura de Programação de Aplicativos que define os padrões de codificação.
b) Uma linguagem de programação usada para criar aplicativos.
c) Um conjunto de funções e procedimentos que permitem a comunicação entre sistemas.
d) Um tipo de sistema de gerenciamento de banco de dados.
©2023 Jitterbit. jitterbit.com 7
--- PAGE 9 ---
TESTE TEÓRICO
3. O que é um Web Service? (Nota: 0,2)
a) É um serviço fornecido por uma empresa de hospedagem de sites.
b) É um serviço web que permite a interação com um banco de dados online.
c) É uma solução para conectar sistemas diferentes via web, usando padrões como XML e SOAP.
d) É um serviço que permite a interação com aplicativos móveis.
4. O que é um token de acesso em integração de sistemas? (Nota: 0,2)
a) Um código secreto usado para acessar uma rede privada.
b) Um arquivo de configuração usado para conectar sistemas diferentes.
c) Uma chave de autenticação usada para autorizar o acesso a um serviço.
d) Um identificador único para um arquivo de dados em um sistema.
5. O que é um "webhook" na integração de sistemas? (Nota: 0,2)
a) É uma ferramenta usada para rastrear o tráfego da web em sistemas corporativos.
b) É uma interface gráfica usada para projetar páginas da web.
c) É uma API que permite a integração de diferentes aplicativos.
d) É uma URL pública fornecida por um sistema para receber notificações automáticas de outro sistema.
6. O que é JSON? (Nota: 0,2)
a) Uma linguagem de programação.
b) Um protocolo de comunicação entre servidores.
c) Um formato de dados leve e de fácil leitura usado para trocar informações entre sistemas.
d) Um método de autenticação e autorização em APIs.
7. Qual é o código de status HTTP que indica sucesso na solicitação? (Nota: 0,2)
a) 200 OK.
b) 404 Not Found.
c) 500 Internal Server Error.
d) 302 Found.
8. O que são headers HTTP? (Nota: 0,2)
a) Conteúdo HTML dos sites.
b) Informações adicionais enviadas pelo cliente e servidor em uma solicitação ou resposta HTTP.
c) Arquivos de configuração do servidor web.
d) Nomes de domínio registrados.
9. Quais são os delimitadores usados para marcar tags em XML? (Nota: 0,2)
a) [ ]
b) { }
c) ( )
d) < >
©2023 Jitterbit. jitterbit.com 8
--- PAGE 10 ---
TESTE TEÓRICO
10. Qual é a diferença entre integração de sistemas síncrona e assíncrona? (Nota: 0,2)
a) Na síncrona, a comunicação ocorre em tempo real com respostas imediatas, enquanto na assíncrona, a
resposta pode ser recebida em um momento posterior.
b) A integração síncrona só pode ocorrer entre sistemas da mesma empresa, enquanto a assíncrona permite
a comunicação entre empresas diferentes.
c) A integração síncrona ocorre apenas em situações de migração de servidores, enquanto a assíncrona é
utilizada em situações de integração de dados.
d) A integração síncrona é mais rápida e eficiente do que a assíncrona.
Desafio
Deverá desenvolver uma API em node.js usando o javascript.
Seu desafio é criar uma API simples para gerenciar os pedidos. A API deve permitir a criação, leitura,
atualização e exclusão de pedidos.
Criar endpoints para as seguintes operações:
● Criar um novo pedido. (Obrigatório).
URL: http://localhost:3000/order
● Obter os dados do pedido passando por parâmetro na URL o número do pedido. (Obrigatório)
URL: http://localhost:3000/order/v10089016vdb
● Listar todos os pedidos. (Opcional)
URL: http://localhost:3000/order/list
● Atualizar o pedido passando por parâmetro na url o número do pedido que será atualizado. (Opcional)
URL: http://localhost:3000/order/v10089016vdb
● Delete o pedido passando por parâmetro na url o número do pedido que será deletado.. (Opcional)
URL: http://localhost:3000/order/v10089016vdb
Armazenar os dados dos pedidos em um banco de dados (Mongodb, SQL ou PostgreSql).
A API que criará o pedido no banco de dados receberá no body o json abaixo:
{
"numeroPedido": "v10089015vdb-01",
"valorTotal": 10000,
"dataCriacao": "2023-07-19T12:24:11.5299601+00:00",
©2023 Jitterbit. jitterbit.com 9
--- PAGE 11 ---
TESTE TEÓRICO
"items": [
{
"idItem": "2434",
"quantidadeItem": 1,
"valorItem": 1000
}
]
}
Exemplo request:
curl --location 'http://localhost:3000/order' \
--header 'Content-Type: application/json' \
--data '{
"numeroPedido": "v10089015vdb-01",
"valorTotal": 10000,
"dataCriacao": "2023-07-19T12:24:11.5299601+00:00",
"items": [
{
"idItem": "2434",
"quantidadeItem": 1,
"valorItem": 1000
}
]
}'
Esta API deverá sofrer uma transformação dos dados, ou seja, deverá fazer o mapping dos campos para
salvar no banco de dados. O JSON ficará desta forma:
{
"orderId": "v10089016vdb",
"value": 10000,
"creationDate": "2023-07-19T12:24:11.529Z",
"items": [
{
"productId": 2434,
"quantity": 1,
"price": 1000
}
]
}
©2023 Jitterbit. jitterbit.com 10
--- PAGE 12 ---
TESTE TEÓRICO
Caso optar pelo banco de dados SQL ou PostgreSql, as tabelas deverão ficar desta forma:
● Tabela: Order
○ Coluna: orderId
○ Coluna: value
○ Coluna: creationDate
● Tabela: Items
○ Coluna: orderId
○ Coluna: productId
○ Coluna: quantity
○ Coluna: price
Caso optar pelo banco de dados MongoDB, a collection deverá ficar desta forma:
Critérios de Avaliação:
● Funcionalidade completa dos requisitos mínimos.
● Código bem organizado e comentado.
● Utilização adequada das convenções de nomenclatura.
● Tratamento de erros robustos e mensagens de erro compreensíveis.
● Uso correto das respostas HTTP adequadas para cada operação.
● Código hospedado em um repositório público no GitHub, com commits organizados e mensagens
claras.
Recursos Adicionais (opcional):
● Implementar autenticação básica (por exemplo, usando tokens JWT).
● Documentar a API usando uma ferramenta como Swagger ou Postman.
Importante: Enviar o link do GitHub.
©2023 Jitterbit. jitterbit.com 11
--- PAGE 13 ---
TESTE TEÓRICO
©2023 Jitterbit. jitterbit.com 12
