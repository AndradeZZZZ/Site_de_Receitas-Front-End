<?php
session_start();

$adminHash = '$2y$12$3YBHfUucmbwutiE0UvzHb.zlAkSdZi/Fd4vOsEZc9n8M3e.AFL.52';

if (isset($_POST['senha'])) {
    if (password_verify($_POST['senha'], $adminHash)) {
        session_regenerate_id(true);
        $_SESSION['admin_passaporte'] = true;
    } else {
        $erro = 'Senha incorreta.';
    }
}

if (isset($_GET['sair'])) {
    unset($_SESSION['admin_passaporte']);
    session_regenerate_id(true);
    header('Location: admin.php');
    exit;
}

if (empty($_SESSION['admin_passaporte'])):
?>
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Admin | Passaporte de Sabores</title>
<style>
body {
    font-family: Arial, sans-serif;
    background: #f8f3ed;
    min-height: 100vh;
    display: grid;
    place-items: center;
}
.admin-box {
    background: white;
    padding: 32px;
    border-radius: 18px;
    max-width: 420px;
    width: 90%;
    box-shadow: 0 10px 35px #0001;
}
input {
    width: 100%;
    padding: 12px;
    box-sizing: border-box;
    margin: 12px 0;
}
button {
    background: #b65b45;
    color: white;
    border: 0;
    padding: 12px 20px;
    border-radius: 8px;
    cursor: pointer;
}
.err { color: red; }
</style>
</head>
<body>
<div class="admin-box">
<h1>Área administrativa</h1>
<p>Passaporte de Sabores</p>

<form method="post">
<label for="senha">Senha de administrador</label>
<input type="password" id="senha" name="senha" required>
<button type="submit">Entrar</button>
</form>

<?php if (!empty($erro)): ?>
<p class="err"><?= htmlspecialchars($erro, ENT_QUOTES, 'UTF-8') ?></p>
<?php endif; ?>

</div>
</body>
</html>
<?php
exit;
endif;

require __DIR__ . '/db.php';

$usuarios = $pdo->query(
    'SELECT id,nome,email,criado_em FROM usuarios ORDER BY id DESC'
)->fetchAll();
?>

<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Usuários | Passaporte de Sabores</title>
<style>
body {
    font-family: Arial, sans-serif;
    background: #f8f3ed;
    padding: 24px;
}
.admin-wrap {
    max-width: 1100px;
    margin: auto;
    background: white;
    padding: 24px;
    border-radius: 18px;
}
table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 22px;
}
th, td {
    text-align: left;
    padding: 12px;
    border-bottom: 1px solid #eee;
}
th { background: #f7eee8; }
</style>
</head>
<body>

<main class="admin-wrap">
<h1>Usuários cadastrados</h1>
<p>Total: <?= count($usuarios) ?> usuário(s)</p>

<a href="admin.php?sair=1">Sair</a>

<table>
<thead>
<tr>
<th>ID</th>
<th>Nome</th>
<th>E-mail</th>
<th>Data de cadastro</th>
</tr>
</thead>

<tbody>
<?php foreach ($usuarios as $u): ?>
<tr>
<td><?= htmlspecialchars((string)$u['id']) ?></td>
<td><?= htmlspecialchars($u['nome'], ENT_QUOTES, 'UTF-8') ?></td>
<td><?= htmlspecialchars($u['email'], ENT_QUOTES, 'UTF-8') ?></td>
<td><?= htmlspecialchars($u['criado_em'], ENT_QUOTES, 'UTF-8') ?></td>
</tr>
<?php endforeach; ?>
</tbody>
</table>

<?php if (!$usuarios): ?>
<p>Ainda não há usuários cadastrados.</p>
<?php endif; ?>

<p>As senhas dos usuários não são exibidas.</p>
</main>

</body>
</html>