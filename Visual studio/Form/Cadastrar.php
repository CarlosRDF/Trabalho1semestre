<?php
// Conexão com MySQL
$conn = new mysqli("localhost", "root", "", "cadastro");

// Verificar conexão
if ($conn->connect_error) {
    die("Falha na conexão: " . $conn->connect_error);
}

// Receber dados do formulário
$nome  = $_POST['nome'];
$email = $_POST['email'];
$senha = password_hash($_POST['senha'], PASSWORD_DEFAULT); // Criptografada

// Inserir no banco
$sql = "INSERT INTO `usuário` (nome, email, Senha) VALUES (?, ?, ?)";

$stmt = $conn->prepare($sql);
$stmt->bind_param("sss", $nome, $email, $senha);

if ($stmt->execute()) {

    // Redirecionar para tela de Login
    header("Location: ../Login/Login.html");
    exit();

} else {
    echo "Erro ao cadastrar: " . $stmt->error;
}

$stmt->close();
$conn->close();
?>
