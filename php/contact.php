<?php
// database connection code
$servername = `localhost`;
$username = `root`;
$password = "";
$database_name = "user";

$con = mysqli_connect($servername, $username, $password, $database_name);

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

$sql = "INSERT INTO `registry` (Name, Phone, Email, PRN, Division, Branch, Year, Clubs) VALUES ('$name', '$phone', '$email', '$prn', '$div', '$branch', '$year', '$club');";
    
if ($con->query($sql) === TRUE) {
    echo '<script type ="text/JavaScript">';
    echo 'alert("Registration Successfull! \n\nCoordinators of respective Club will get back to you as soon as we confirm your registration.")';
    echo '</script>';
    echo '<script type="text/javascript">alert("Go Back?");history.go(-1);</script>';
}
else {
    echo "Error: " . $sql . "<br>" .$con->error;
}
$con->close();
?>