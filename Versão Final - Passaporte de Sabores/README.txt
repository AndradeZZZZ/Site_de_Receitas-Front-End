PASSAPORTE DE SABORES — PHP + SQLITE (SEM XAMPP)

IMPORTANTE: requer PHP instalado e extensão PDO SQLite habilitada. Live Server não executa PHP.

1) Extraia a pasta do projeto.
2) Abra um terminal/Prompt de Comando na pasta do projeto.
3) Execute: php -S localhost:8000
4) Abra: http://localhost:8000/index.php
5) Cadastro: http://localhost:8000/cadastro.php
6) Login: http://localhost:8000/login.php

O banco será criado automaticamente em data/passaporte_sabores.sqlite, junto da pasta do projeto. Não é necessário importar SQL nem instalar XAMPP/MySQL.

Se o comando php não for reconhecido, PHP precisa ser instalado e adicionado ao PATH do Windows. Se PDO SQLite estiver ausente, habilite a extensão sqlite3/pdo_sqlite no php.ini da instalação do PHP.

Cadastro/login usam prepared statements, password_hash/password_verify e sessões PHP. O logout encerra a sessão. Recuperação de senha no modo local gera um link na própria tela (não envia e-mail); envio real requer SMTP.

O index original foi convertido para index.php para mostrar estado da sessão e link Sair. Conteúdo, receitas, imagens, CSS e JS do site foram preservados.
