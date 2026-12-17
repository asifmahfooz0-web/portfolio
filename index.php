<?php
session_start();
require 'config.php';
if (empty($_SESSION['csrf'])) $_SESSION['csrf'] = bin2hex(random_bytes(32));
$h = fn($s) => htmlspecialchars($s, ENT_QUOTES, 'UTF-8');
$flash = ''; $old = ['name'=>'','email'=>'','subject'=>'','message'=>''];
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    foreach ($old as $k => $_) $old[$k] = trim($_POST[$k] ?? '');
    $err = '';
    if (!hash_equals($_SESSION['csrf'], $_POST['csrf'] ?? '')) $err = 'Session expired. Reload the page and try again.';
    elseif (!empty($_POST['website'])) { $flash = '<div class="msg ok">Message sent. Thank you!</div>'; }
    elseif ($old['name']===''||$old['subject']===''||$old['message']==='') $err = 'Please fill in all fields.';
    elseif (!filter_var($old['email'], FILTER_VALIDATE_EMAIL)) $err = 'Please enter a valid email address.';
    elseif (mb_strlen($old['message']) > 3000) $err = 'Message is too long (3000 characters max).';
    else {
        mysqli_report(MYSQLI_REPORT_OFF);
        $db = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
        if ($db->connect_errno) $err = 'Could not reach the database. Please try again later.';
        else {
            $db->set_charset('utf8mb4');
            $st = $db->prepare('INSERT INTO queries (name,email,subject,message,ip_address) VALUES (?,?,?,?,?)');
            $ip = $_SERVER['REMOTE_ADDR'] ?? '';
            $st->bind_param('sssss', $old['name'], $old['email'], $old['subject'], $old['message'], $ip);
            if ($st->execute()) {
                $flash = '<script>window.alert("Message sent. Thank you, I will reply soon.")</script>';
                $old = ['name'=>'','email'=>'','subject'=>'','message'=>''];
                $_SESSION['csrf'] = bin2hex(random_bytes(32));
            } else $err = 'Your message could not be saved. Please try again.';
            $st->close(); $db->close();
        }
    }
    if ($err) $flash = '<div class="msg err">' . $h($err) . '</div>';
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Asif Mahfooz | Frontend / Web Developer</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;800&family=Fira+Code&display=swap" rel="stylesheet">
<link rel="stylesheet" href="style.css">
</head>
<body>
<button id="toggle" aria-label="Menu" aria-expanded="false"><i></i><i></i><i></i></button>
<nav id="side">
  <a href="#top">Home</a><a href="#about">About</a><a href="#skills">Skills</a><a href="#work">Projects</a><a href="#experience">Experience</a><a href="#contact">Contact</a>
  <small>asifmahfooz0@gmail.com</small>
</nav>

<header id="top">
  <div class="blob b1"></div><div class="blob b2"></div>
  <div class="hero">
    <small>&lt;hello world /&gt; I am</small>
    <h1>Asif <span>Mahfooz</span></h1>
    <p class="role"><b id="role"></b></p>
    <a class="btn p" href="#about">Find out more</a><a class="btn o" href="#contact">Hire me</a>
  </div>
  <div class="scroll"></div>
</header>

<section id="about"><div class="wrap rev">
  <h2>I turn designs into pixels and data into pages.</h2>
  <p class="lead">Web designer and developer with nearly 3 years of experience building responsive, SEO-friendly websites and dynamic PHP/MySQL applications. I connect clean front ends to backend systems with AJAX and APIs, and use AI tools like Claude and ChatGPT to speed up coding while reviewing every output. B.Sc. (Mathematics) graduate.</p>
  <div class="stats"><div><strong data-n="3">0</strong><span>Years in web dev</span></div><div><strong data-n="4">0</strong><span>Roles held</span></div><div><strong data-n="6">0</strong><span>Years running a business</span></div></div>
</div></section>

<section id="skills"><div class="wrap">
  <h2>What I work with</h2>
  <div class="cards" id="cards"></div>
</div></section>

<div class="mq" aria-hidden="true"><div id="mq"></div></div>

<section id="work"><div class="wrap"><h2>Projects</h2><p class="lead">Things I have built, from the work history on my resume.</p></div>
  <div class="wrap grid" id="grid"></div>
</section>

<section id="experience"><div class="wrap">
  <h2>Experience</h2>
  <div class="tl" id="tl"></div>
</div></section>

<section class="edu"><div class="wrap rev">
  <h2>Education</h2>
  <p><strong>B.Sc. (Mathematics)</strong>, L.N.M.U., Darbhanga, Bihar (M.L.S.M. College), 2020 - 2024</p>
  <p><strong>Intermediate of Science (Mathematics)</strong>, B.S.E.B., Patna, Bihar (M.G. College, Darbhanga), 2018 - 2020</p>
</div></section>

<section id="contact"><div class="wrap">
  <h2>Let's build something.</h2>
  <p class="lead">Have a project or a job opening? Send a message and I will reply within a day or two.</p>
  <div class="cw">
    <div class="info rev">
      <p>asifmahfooz0@gmail.com</p><p>+91 8544585846</p><p>Laxmi Nagar, Delhi - 110092</p>
    </div>
    <form method="post" action="index.php#contact" class="rev">
      <?= $flash ?>
      <input type="hidden" name="csrf" value="<?= $h($_SESSION['csrf']) ?>">
      <input class="hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
      <label for="name">Your name</label><input id="name" name="name" maxlength="100" required value="<?= $h($old['name']) ?>">
      <label for="email">Email address</label><input id="email" name="email" type="email" maxlength="150" required value="<?= $h($old['email']) ?>">
      <label for="subject">Subject</label><input id="subject" name="subject" maxlength="150" required value="<?= $h($old['subject']) ?>">
      <label for="message">Message</label><textarea id="message" name="message" required><?= $h($old['message']) ?></textarea>
      <button class="btn p" type="submit">Send message</button>
    </form>
  </div>
</div></section>

<footer>© <?= date('Y') ?> Asif Mahfooz · <a href="mailto:asifmahfooz0@gmail.com">asifmahfooz0@gmail.com</a></footer>
<a id="up" href="#top" aria-label="Back to top">↑</a>
<script src="script.js"></script>
<?= $flash ? '<script>location.hash="contact"</script>' : '' ?>
</body>
</html>
