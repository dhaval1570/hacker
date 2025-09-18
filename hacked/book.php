<?php
$conn = new mysqli("localhost", "root", "", "counselling");

if ($conn->connect_error) {
  die("Connection failed: " . $conn->connect_error);
}

$counsellor = $_POST['counsellor'];
$student = $_POST['student'];
$date = $_POST['date'];
$time = $_POST['time'];

$sql = "INSERT INTO bookings (counsellor_name, student_name, date, time)
        VALUES ('$counsellor', '$student', '$date', '$time')";

if ($conn->query($sql) === TRUE) {
  echo "Booking confirmed!";
} else {
  echo "Error: " . $conn->error;
}

$conn->close();
?>
