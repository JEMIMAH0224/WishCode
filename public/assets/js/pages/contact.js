const form = document.querySelector('.contact-form');

// on désactive les bulles du navigateur pour afficher nos propres messages
form.noValidate = true;

// les champs à vérifier et leur message quand ils sont vides
// NOUVEAU : optional: true = le champ peut rester vide
const fieldsToCheck = [
  { id: 'contact-name', emptyMessage: 'Veuillez indiquer votre nom.' },
  { id: 'contact-email', emptyMessage: 'Veuillez indiquer votre adresse e-mail.' },
  { id: 'contact-phone', emptyMessage: '', optional: true },
  { id: 'contact-message', emptyMessage: 'Veuillez écrire votre message.' },
  { id: 'contact-consent', emptyMessage: 'Veuillez accepter l’utilisation de vos données pour envoyer votre demande.' },
];

// format d'un e-mail : quelquechose @ quelquechose . quelquechose
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 0 ou +33, puis un chiffre de 1 à 9, puis 8 chiffres (ex. 06 12 34 56 78 ou +33 6 12 34 56 78)
const phonePattern = /^(0|\+33)[1-9][0-9]{8}$/;

// trouve le <p class="contact-form__error"> qui va avec le champ
function getErrorElement(input) {
  // la case à cocher : le message est juste après le <div class="contact-form__consent">
  if (input.type === 'checkbox') {
    return input.parentElement.nextElementSibling;
  }

  // les autres champs : le message est dans le même <div class="contact-form__field">
  return input.parentElement.querySelector('.contact-form__error');
}

// affiche le message sous le champ et met le champ en rouge
function showError(input, message) {
  const error = getErrorElement(input);

  input.setAttribute('aria-invalid', 'true');
  error.textContent = message;
}

// enlève le message et le rouge
function hideError(input) {
  const error = getErrorElement(input);

  input.removeAttribute('aria-invalid');
  error.textContent = '';
}

// renvoie le message d'erreur du champ, ou '' si tout va bien
function getErrorMessage(input, field) {
  // la case à cocher : elle doit être cochée
  if (input.type === 'checkbox') {
    if (input.checked) {
      return '';
    }
    return field.emptyMessage;
  }

  // trim() enlève les espaces au début et à la fin : "   " compte comme vide
  const value = input.value.trim();

  // NOUVEAU : un champ facultatif vide, c'est bon
  if (value === '' && field.optional) {
    return '';
  }

  //  champ obligatoire vide
  if (value === '') {
    return field.emptyMessage;
  }

  // e-mail mal écrit
  if (input.type === 'email' && !emailPattern.test(value)) {
    return 'Veuillez saisir une adresse e-mail valide.';
  }

  // téléphone mal écrit
  if (input.type === 'tel') {
    // on enlève les espaces, points et tirets : "06 12.34-56 78" devient "0612345678"
    const phone = value.replace(/[\s.-]/g, '');

    if (!phonePattern.test(phone)) {
      return 'Veuillez saisir un numéro de téléphone valide.';
    }
  }

  return '';
}

// vérifie un champ, affiche ou enlève l'erreur, et dit s'il est valide
function checkField(field) {
  const input = document.getElementById(field.id);
  const message = getErrorMessage(input, field);

  if (message === '') {
    hideError(input);
    return true;
  }

  showError(input, message);
  return false;
}

// ----- Au clic sur "Envoyer ma demande" -----
form.addEventListener('submit', (event) => {
  let firstInvalidInput = null;

  fieldsToCheck.forEach((field) => {
    const isValid = checkField(field);

    // on garde le premier champ en erreur pour y placer le curseur
    if (!isValid && firstInvalidInput === null) {
      firstInvalidInput = document.getElementById(field.id);
    }
  });

  // s'il y a au moins une erreur : on bloque l'envoi
  if (firstInvalidInput !== null) {
    event.preventDefault();
    firstInvalidInput.focus();
  }
});

// ----- Préparation de chaque champ -----
fieldsToCheck.forEach((field) => {
  const input = document.getElementById(field.id);

  // les lecteurs d'écran annonceront le message quand il apparaît
  getErrorElement(input).setAttribute('aria-live', 'polite');

  // CA3 : quand le visiteur corrige le champ, le message disparaît
  // la case à cocher prévient avec "change", les autres champs avec "input"
  let eventName = 'input';
  if (input.type === 'checkbox') {
    eventName = 'change';
  }

  input.addEventListener(eventName, () => {
    // on revérifie seulement si le champ était déjà en erreur
    if (input.getAttribute('aria-invalid') === 'true') {
      checkField(field);
    }
  });
});
