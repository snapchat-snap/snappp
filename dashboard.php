<?php
session_start();

if(!isset($_SESSION['username'])){
header("Location: login.html");
exit();
}
?>

<!DOCTYPE html>
<html>

<head>
<title>Dashboard</title>

<style>

body{
font-family:Arial;
background:#f4f4f4;
margin:0;
}

.header{
background:#FFFC00;
padding:20px;
text-align:center;
font-size:24px;
}

.container{
text-align:center;
padding:40px;
}

button{
padding:10px 20px;
background:black;
color:white;
border:none;
border-radius:6px;
cursor:pointer;
}

</style>

</head>

<body>

<div class="header">

Welcome <?php echo $_SESSION['username']; ?>

</div>

<div class="container">

<h2>You are logged in 🎉</h2>

<a href="logout.php">
<button>Logout</button>
</a>

</div>

</body>
</html>