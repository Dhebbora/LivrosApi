# Minha Leitura
API REST desenvolvida com Java + Spring Boot para gerenciamento de livros.<br>
O projeto segue uma arquitetura em camadas e utiliza o padrão de projeto Facade<br> para centralizar a lógica de negócio e simplificar a comunicação entre as camadas.
<br>
<h2>Tecnologias Utilizadas</h2>
- Java 17+<br>
- Spring Boot<br>
- Spring Web<br>
- Spring Data JPA<br>
- Hibernate<br>
- Maven<br>
- H2 / Banco relacional<br>
- Lombok<br>
<br>
<h2>Arquitetura do Projeto</h2>
O projeto foi organizado seguindo o padrão de separação por responsabilidades
<br>
<h2>Porque escolhi o Facade?</h2>
O Facade é um padrão de projeto estrutural que fornece uma interface simplificada para um conjunto de classes complexas, em vez do Controller conversar diretamente com vários Services, ele conversa apenas com a Facade, isso deixa o Controller mais limpo, facilita a manutenção e os testes e reduz acoplamentos desncessários.
<br>
<h2> Como o Facade foi aplicado nesse projeto?</h2>
No projeto foi criada a classe: <b>facade/LivroFacade.java</b><br>
O fluxo funciona assim: <b>Controller → Facade → Services → Repository</b>
<br>
<h2> Como executar o projetinho</h2>
1) Você deve clonar o repositório: <b>git clone <url-do-repo></b><br>
2) Entrar na pasta: <b>cd livros-api</b><br>
3) Rodar o projeto: <b>mvn spring-boot:run</b><br>
<br>
Ou executar pela classe: <b>LivroApiApplication.java</b><br>

<h2>Status da Aplicação:</h2>
✅ Java 21.0.7 <br>
✅ Spring Boot 3.2.0 <br>
✅ Tomcat rodando na porta 9090<br>
✅ Banco H2 criado com sucesso<br>
✅ Frontend como página inicial<br>

<br>
<h2>Portas:</h2>
Aplicação: http://localhost:9090<br>
H2 Console: http://localhost:9090/h2-console<br>
API REST: http://localhost:9090/api/livros<br>
<br>

Site que usei para adicionar Emojis: https://emojipedia.org/
