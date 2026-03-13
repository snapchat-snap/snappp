<?php

$conn = new mysqli("localhost","root","","snap_project");

if($conn->connect_error){
die("Connection failed");
}

$email = $_POST['email'];
$password = $_POST['password'];   // no hashing

$sql = "INSERT INTO users(username,password)
VALUES('$email','$password')";

if($conn->query($sql)){
echo "Signup Successful";
}
else{
echo "Error: ".$conn->error;
}

?>