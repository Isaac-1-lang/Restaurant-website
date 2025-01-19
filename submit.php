<?php
// Server connection.
$server_name = "localhost";
$username = "root";
$password ="";
$database_name = "Home_Delivery";
// Creating the connection
$conn = new mysqli($server_name, $username, $password, $database_name);
if($conn->connect_error) {
    die("Connection failed:". $conn->connect_error);
} else {
    $first_name =$conn->real_escape_string ($_POST['first_name']);
    $last_name = $conn->real_escape_string($_POST['last_name']);
    $email = $conn->real_escape_string($_POST['email']);
    $phone = $conn->real_escape_string($_POST['phone']);
    $address1 =$conn->real_escape_string( $_POST['sector']);
    $address2 = $conn->real_escape_string($_POST['district']);
    $address3 = $conn->real_escape_string($_POST['province']);
    //Insert into the database
$sql = "Insert into user_register((First_Name,Last_Name,Email,Phone_Number,Foodlist,Province,District,Sector) values('$first_name', '$last_name', '$email', '$phone', '$address1', '$address2', '$address3'))";
}
if($conn->query($sql) === TRUE) {
    echo "Data stored Successfully";
} else {
    "Error: ". $sql . "<br>". $conn->error;
}
4conn->close();
?>