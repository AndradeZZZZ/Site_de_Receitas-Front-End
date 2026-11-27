<?php
// SQLite: cria o banco e tabelas automaticamente. Requer PDO SQLite habilitado no PHP.
$dbDir = __DIR__ . '/data';
if (!is_dir($dbDir) && !mkdir($dbDir, 0755, true)) { http_response_code(500); exit('Não foi possível criar a pasta data.'); }
try {
  $pdo = new PDO('sqlite:' . $dbDir . '/passaporte_sabores.sqlite');
  $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
  $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
  $pdo->exec('PRAGMA foreign_keys = ON');
  $pdo->exec("CREATE TABLE IF NOT EXISTS usuarios (id INTEGER PRIMARY KEY AUTOINCREMENT, nome TEXT NOT NULL, email TEXT NOT NULL UNIQUE, senha TEXT NOT NULL, criado_em TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)");
  $pdo->exec("CREATE TABLE IF NOT EXISTS recuperacoes (id INTEGER PRIMARY KEY AUTOINCREMENT, usuario_id INTEGER NOT NULL, token_hash TEXT NOT NULL, expira TEXT NOT NULL, FOREIGN KEY(usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE)");
} catch (PDOException $e) { http_response_code(500); exit('Erro ao abrir o banco SQLite. Confira se o PHP possui a extensão PDO SQLite habilitada.'); }
?>
