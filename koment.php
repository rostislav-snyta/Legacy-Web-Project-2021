
<!-- moje -->	
<?php 
date_default_timezone_set("Europe/Prague");
?>

<?php 

include 'config.php';

error_reporting(0); // For not showing any error

if (isset($_POST['submit'])) { // Check press or not Post Comment Button
	$name = $_POST['name']; // Get Name from form
	$email = $_POST['email']; // Get Email from form
	$comment = $_POST['comment']; // Get Comment from form


    $date = date('Y-m-d H:i:s'); // moje

// date jsem prihodil 
	$sql = "INSERT INTO comments (name, email, comment, date) 
			VALUES ('$name', '$email', '$comment', '$date')";
	$result = mysqli_query($conn, $sql);
	if ($result) {
		echo "<script>alert('Komentář úspěšně udělen.')</script>";
	} else {
		echo "<script>alert('Bohužel něco selhalo - komentář neudělen')</script>";
	}
}

?>

<!DOCTYPE html>
<html>
<head>
	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width, initial-scale=1.0">
	<link rel="stylesheet" type="text/css" media="screen and (max-width: 800px)" href="malykoment.css">
    <link rel="stylesheet" type="text/css"  media="screen and (min-width: 801px)" href="style.css">
	<script src="jskoment.js" defer></script>
	<title>KOMENT</title>
</head>
<body>
<div id="prekryti" onclick="heslo()">
	<span id="textprekryti">Chcete-li vložit komentář zadejte heslo...heslo nenastaveno, stačí 5x kliknout na button 
		(click the button 5 times in order to post a comment)</span>
	<input id="inputprekryti" type="text" placeholder="Vložit heslo">
	<button id="buttonprekryti" >Potvrdit heslo</button>
</div>
	<div class="wrapper">
		<form action="" method="POST" class="form">
			<div class="row">
				<div class="input-group">
					<label for="name">Jméno / přezdívka (Name)</label>
					<input type="text" name="name" id="name" placeholder="Zde uveďte vaše jméno" required>
				</div>
				<div class="input-group">
					<label for="email">Email <span style="font-weight: 400; font-size: 14px">(není povinný / optional)</span></label>
					<input type="email" name="email" id="email" placeholder="Zde uveďte váš email">
				</div>
			</div>
			<div class="input-group textarea">
				<label for="comment">Komentář (Comment)</label>
				<textarea id="comment" name="comment" placeholder="Zde napište váš komentář" required ></textarea>
			</div>
			<div class="input-group">
				<button name="submit" class="btn">Vložit komentář</button>
			</div>

			<!-- moje-->
			<div class="input-group">
					<input type='hidden' name='date' >
				</div>

		</form>
		<div class="prev-comments">
			<?php 
			
			$sql = "SELECT * FROM comments";
			$result = mysqli_query($conn, $sql);
			if (mysqli_num_rows($result) > 0) {
				while ($row = mysqli_fetch_assoc($result)) {

			?>
			<div class="single-item">
				<h4><?php echo $row['name']; ?></h4>
				<a href="mailto:<?php echo $row['email']; ?>"><?php echo $row['email']; ?></a>

                <p><?php echo $row['comment']; ?></p>


				<!-- moje -->					
				<p id="datum"><?php echo $row['date']; ?></p> 
				
			</div>
			<?php
				}
			}
			
			?>
		</div>
	</div>
</body>
</html>