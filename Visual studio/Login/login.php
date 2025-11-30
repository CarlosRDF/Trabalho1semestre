<?php
session_start();

// Conexão com MySQL
$conn = new mysqli("localhost", "root", "", "cadastro");

if ($conn->connect_error) {
    die("Falha na conexão: " . $conn->connect_error);
}

$email = $_POST['email'];
$senha = $_POST['senha'];

// Buscar usuário pelo email
$sql = "SELECT * FROM `usuário` WHERE email = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("s", $email);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 1) {
    $user = $result->fetch_assoc();

    // Verificar senha
    if (password_verify($senha, $user['Senha'])) {

        // Criar sessão
        $_SESSION['user_id'] = $user['email'];

        // Redirecionar para home
        echo "<script>
            localStorage.setItem('logado', 'true');
            window.location.href = '../home/index.php';
        </script>";
        exit();
    }
}

// Se chegar aqui → login errado
echo "<script>
    alert('Email ou senha incorretos');
    window.location.href = 'Login.html';
</script>";
