<!DOCTYPE html>
<html lang="en">
<?php
// database connection code
$servername = "localhost";
$username = "root";
$password = "";
$database_name = "user";

//$con = mysqli_connect($servername, $username, $password, $database_name);
include("config.php");
if(!isset($_COOKIE['vc_ck_user_Id'])){
    echo "User Not Logged in: <br>";

}
else{
if ($con->connect_error) {
    die("Failed to Connect!" .$con->connect_error   );
}

// database insert SQL code
$name = $_POST["name"];
$phone = $_POST["phone"];
$email = $_POST["email"];
$prn = $_POST["prn"];
$div = $_POST["div"];   
$branch = $_POST["branch"];
$year = $_POST["year"];
$club = $_POST["club"];
$userid =$_COOKIE['vc_ck_user_Id'];


$sql = "INSERT INTO `registry` (Name, Phone, Email, PRN, Division, Branch, Year, Clubs,User_Id) VALUES ('$name', '$phone', '$email', '$prn', '$div', '$branch', '$year', '$club','$userid');";
    
if ($con->query($sql) === TRUE) {
    echo '<script type ="text/JavaScript">';
    echo 'alert("Registration Successfull!")';
    echo '</script>';
}
else {
    echo "Error: " . $sql . "<br>" .$con->error;
}
$con->close();
}
?>
<body>
</html>