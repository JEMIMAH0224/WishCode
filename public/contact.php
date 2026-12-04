<?php

use PHPMailer\PHPMailer\PHPMailer;

require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../vendor/autoload.php';

$message_sent = false;
$message_error = false;
$form_error = false;
//i want this code to run if the the data is valide and true ,and also if the user has submitted the form.
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['submit'])) {

//if the form is valide
//isset() only checks that the field exists, not that it contains something.
//A name made only of spaces passes. Your JS blocks it, but anyone can switch the JS off.
//Add 2 checks to your if. thats why you are supposed to use the trim function for it removes whitespace from the beginning and end of a string.
    if (
            isset($_POST['nom'],
                    $_POST['email'],
                    $_POST['demande'],
                    $_POST['type-projet'],
                    $_POST['budget'],
                    $_POST['message'],
                    $_POST['consentement'])
            && filter_var($_POST['email'], FILTER_VALIDATE_EMAIL)
            && trim($_POST['nom']) !== ''
            && trim($_POST['message']) !== ''
        //!== means not identical to.'' represents an empty string.
        //After removing spaces from the submitted name, check that something is still there.
    ) {

//submit the form
        $name = $_POST['nom'];
        $email = $_POST['email'];
        $telephone = $_POST['telephone'] ?? '';
        $subject1 = $_POST['demande'];
        $subject2 = $_POST['type-projet'];
        $subject3 = $_POST['budget'];
        $message = $_POST['message'];
        $consent = $_POST['consentement'];


        $body = "";

        $body .= "from: " . $name . "\r\n";
        $body .= "email: " . $email . "\r\n";
        $body .= "telephone: " . $telephone . "\r\n";
        $body .= "demande: " . $subject1 . "\r\n";
        $body .= "type-projet: " . $subject2 . "\r\n";
        $body .= "budget: " . $subject3 . "\r\n";
        $body .= "message: " . $message . "\r\n";
        $body .= "consentement: " . $consent . "\r\n";


        $mail = new PHPMailer(true);

        try {
            // Paramètres du serveur SMTP Gmail
            $mail->isSMTP();
            $mail->Host       = SMTP_HOST;
            $mail->SMTPAuth   = true;
            $mail->Username   = SMTP_USER;
            $mail->Password   = SMTP_PASS;
            $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
            $mail->Port       = SMTP_PORT;
            $mail->CharSet    = 'UTF-8';

            // Expéditeur et destinataire
            $mail->setFrom(SMTP_USER, 'Site WishCode');
            $mail->addAddress(SMTP_USER);
            $mail->addReplyTo($email, $name);

            // Contenu du mail
            $mail->isHTML(false);
            $mail->Subject = 'Nouvelle demande depuis le site WishCode';
            $mail->Body    = $body;

            $mail->send();
            $message_sent = true;

        } catch (Exception $e) {
            $message_error = true;
            error_log("WishCode PHPMailer Error: " . $mail->ErrorInfo);
        }

    } else {
        $form_error = true;
    }
}
?>


<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="icon" href="assets/images/favicon/icon.webp" sizes="32x32" type="image/png">
    <link rel="canonical" href="https://agence-wishcode.lpmiaw.univ-lr.fr/">
    <meta property="og:site_name" content="WishCode">
    <title>Contact — WishCode</title>
    <meta name="description"content="Présentez-nous votre projet : premier échange sans engagement, devis gratuit sous 48 h. Contactez WishCode, agence web à La Rochelle.">
    <script src="assets/js/components/theme.js"></script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="stylesheet" href="assets/css/reset.css">
    <link rel="stylesheet" href="assets/css/bases.css">
    <link rel="stylesheet" href="assets/css/pages/contact.css">
    <link rel="stylesheet" href="assets/css/pages/contact_responsive.css">
    <link rel="stylesheet" href="assets/css/components/footer.css">
    <link rel="stylesheet" href="assets/css/components/header.css">

    <script src="assets/js/components/header.js" defer></script>
    <script src="assets/js/components/footer.js" defer></script>

    <!--
    The idea is to load your JavaScript validation only when the form is still available for the user to complete.

        For example:
        - Before submission: load JavaScript.
        - After successful submission: don't load it.
        - When displaying an error: don't load it.


    -->
    <?php if (!$message_sent && !$message_error && !$form_error): ?>
        <script src="assets/js/pages/contact.js" defer></script>
    <?php endif; ?>

</head>
<body>
<header class="site-header"></header>

<main>

    <section class="contact-hero">

        <div class="contact-hero__intro">
            <p class="contact-hero__overline">Contact</p>

            <h1 class="contact-hero__title">
                Réserver une <span class="contact-hero__accent">visite.</span>
            </h1>

            <p class="contact-hero__description">
                Présentez-nous votre projet : premier échange sans engagement, devis gratuit sous 48h.
            </p>

            <div class="contact-hero__promises">
                <div class="contact-hero__promise">
                    <p class="contact-hero__promise-label">Devis</p>
                    <p class="contact-hero__promise-value">Gratuit</p>
                </div>
                <div class="contact-hero__promise">
                    <p class="contact-hero__promise-label">Réponse</p>
                    <p class="contact-hero__promise-value">Sous 48h</p>
                </div>
                <div class="contact-hero__promise">
                    <p class="contact-hero__promise-label">Validité du devis</p>
                    <p class="contact-hero__promise-value">30 jours</p>
                </div>
            </div>
        </div>

        <div class="contact-hero__form">
            <?php if ($message_sent): ?>

                <div class="contact-form__status contact-form__status--success" role="status">
                    <h2 class="contact-form__status-title">Votre message a été envoyé.</h2>
                    <p class="contact-form__status-text">Merci ! Nous vous répondons sous 48&nbsp;h.</p>
                </div>

            <?php elseif ($message_error): ?>

                <div class="contact-form__status contact-form__status--error" role="alert">
                    <h2 class="contact-form__status-title">Échec de l’envoi.</h2>
                    <p class="contact-form__status-text">Votre message n’a pas pu être envoyé. Réessayez ou écrivez-nous
                        à contact.wishcode@gmail.com.</p>
                    <a class="contact-form__link" href="contact.php">Revenir au formulaire</a>
                </div>

            <?php elseif ($form_error): ?>

                <div class="contact-form__status contact-form__status--error" role="alert">
                    <h2 class="contact-form__status-title">Formulaire incomplet.</h2>
                    <p class="contact-form__status-text">Veuillez vérifier les informations saisies et réessayer.</p>
                    <a class="contact-form__link" href="contact.php">Revenir au formulaire</a>
                </div>

            <?php else: ?>

                <form class="contact-form" action="contact.php" method="POST">

                    <div class="contact-form__header">
                        <h2 class="contact-form__title">Parlez-nous de votre projet</h2>
                        <p class="contact-form__hint">Les champs marqués d’une <span
                                    class="contact-form__required">*</span> sont obligatoires.</p>
                    </div>

                    <div class="contact-form__row">
                        <div class="contact-form__field">
                            <label class="contact-form__label" for="contact-name">Nom <span
                                        class="contact-form__required">*</span></label>
                            <input class="contact-form__input" type="text" id="contact-name" name="nom"
                                   placeholder="Prénom Nom" required>
                            <p class="contact-form__error" id="contact-consent-error"></p>
                        </div>

                        <div class="contact-form__field">
                            <label class="contact-form__label" for="contact-email">E-mail <span
                                        class="contact-form__required">*</span></label>
                            <input class="contact-form__input" type="email" id="contact-email" name="email"
                                   placeholder="nom@marque.fr" required>
                            <p class="contact-form__error" id="contact-consent-error"></p>
                        </div>
                    </div>

                    <div class="contact-form__row">
                        <div class="contact-form__field">
                            <label class="contact-form__label" for="contact-phone">Téléphone</label>
                            <input class="contact-form__input" type="tel" id="contact-phone" name="telephone"
                                   placeholder="06 00 00 00 00">
                            <p class="contact-form__error" id="contact-consent-error"></p>
                        </div>

                        <div class="contact-form__field">
                            <label class="contact-form__label" for="contact-request">Votre demande <span
                                        class="contact-form__required">*</span></label>
                            <select class="contact-form__input contact-form__input--select" id="contact-request"
                                    name="demande" required>
                                <option value="devis" selected>Demande de devis</option>
                                <option value="question">Question</option>
                                <option value="accompagnement">Accompagnement</option>
                            </select>
                        </div>
                    </div>

                    <div class="contact-form__row">
                        <div class="contact-form__field">
                            <label class="contact-form__label" for="contact-type">Type de projet</label>
                            <select class="contact-form__input contact-form__input--select" id="contact-type"
                                    name="type-projet">
                                <option value="site-vitrine">Site vitrine</option>
                                <option value="e-commerce">E-commerce</option>
                                <option value="application">Application / logiciel</option>
                                <option value="referencement">Référencement</option>
                                <option value="accompagnement">Accompagnement web</option>
                            </select>
                        </div>

                        <div class="contact-form__field">
                            <label class="contact-form__label" for="contact-budget">Budget indicatif</label>
                            <select class="contact-form__input contact-form__input--select" id="contact-budget"
                                    name="budget">
                                <option value="a-definir">À définir</option>
                                <option value="moins-2000">Moins de 2 000 €</option>
                                <option value="2000-5000">2 000 – 5 000 €</option>
                                <option value="plus-5000">Plus de 5 000 €</option>
                            </select>
                        </div>
                    </div>

                    <div class="contact-form__field">
                        <label class="contact-form__label" for="contact-message">Message <span
                                    class="contact-form__required">*</span></label>
                        <textarea class="contact-form__input contact-form__input--textarea" id="contact-message"
                                  name="message"
                                  rows="5" placeholder="Votre marque, vos objectifs, vos délais…" required></textarea>
                        <p class="contact-form__error" id="contact-consent-error"></p>
                    </div>

                    <div class="contact-form__consent">
                        <input class="contact-form__checkbox" type="checkbox" id="contact-consent" name="consentement"
                               required>
                        <label class="contact-form__consent-label" for="contact-consent">
                            J’accepte que mes données soient utilisées pour traiter ma demande, conformément à la
                            <a class="contact-form__link" href="politique-confidentialite.html" target="_blank" rel="noopener">politique
                                de confidentialité</a>.
                        </label>
                    </div>
                    <p class="contact-form__error" id="contact-consent-error"></p>

                    <button class="button button--dark contact-form__submit" type="submit" name="submit">Envoyer ma
                        demande →
                    </button>

                </form>
            <?php
            endif;
            ?>

        </div>
    </section>

    <section class="contact-info">

        <p class="contact-info__overline">Coordonnées</p>
        <h2 class="contact-info__title">Nous joindre directement</h2>

        <address class="contact-info__list">

            <div class="contact-info__item">
                <p class="contact-info__label">E-mail</p>
                <a class="contact-info__value" href="mailto:contact.wishcode@gmail.com">contact.<strong>wishcode</strong>@gmail.com</a>
                <p class="contact-info__note">Pour toute demande</p>
            </div>

            <div class="contact-info__item">
                <p class="contact-info__label">Téléphone</p>
                <a class="contact-info__value" href="tel:+33478000000">04 78 00 00 00</a>
                <p class="contact-info__note">Du lundi au vendredi</p>
            </div>

            <div class="contact-info__item">
                <p class="contact-info__label">Réseaux sociaux</p>
                <a class="contact-info__value" href="https://www.instagram.com/contact.wishcode/" target="_blank" rel="noopener">Instagram</a>
                <a class="contact-info__value" href="https://www.linkedin.com/in/wishcode-lr-2a479843a/" target="_blank" rel="noopener">LinkedIn</a>
            </div>

            <div class="contact-info__item">
                <p class="contact-info__label">Studio</p>
                <p class="contact-info__value">44 Av. Albert Einstein</p>
                <p class="contact-info__note">17000 La Rochelle</p>
            </div>

        </address>

    </section>

</main>

<footer class="site-footer"></footer>

<button id="scrollToTop" class="scroll-to-top" aria-label="Retour en haut">
  <svg class="scroll-to-top__progress" viewBox="0 0 48 48">
    <circle class="scroll-to-top__track" cx="24" cy="24" r="21" />
    <circle class="scroll-to-top__bar" cx="24" cy="24" r="21" />
  </svg>

  <span>↑</span>
</button>

<script src="assets/js/components/scroll-top.js" defer></script>

</body>
</html>
