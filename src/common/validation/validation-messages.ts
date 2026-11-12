export const VALIDATION_MESSAGES = {
  required: 'Le champ $property est obligatoire',
  isString: 'Le champ $property doit être une chaîne de caractères',
  minLength:
    'Le champ $property doit contenir au moins $constraint1 caractères',
  maxLength: 'Le champ $property doit contenir au plus $constraint1 caractères',
  isEnum:
    "Le champ $property doit avoir l'une des valeurs suivantes : $constraint2",
  isInt: 'LeChamp $property doit etre un nombre entier ',
  min: 'Le champ $property doit être supérieur ou égal à $constraint1',
  max: 'Le champ $property doit être inférieur ou égal à $constraint1',
  isEmail: 'Le champ $property doit être une adresse e-mail valide',
  cin: 'Le champ $property doit contenir exactement 8 chiffres',
  isArray: 'Le champ $property doit être un tableau',
  arrayUnique: 'Le champ $property doit contenir des valeurs uniques',
};

// Thrown by hand in services, so class-validator placeholders do not apply here.
export const notFoundMessage = (id: number) =>
  `Aucun élément ne correspond à l'id ${id}`;

// Authentication and ownership, also thrown or sent by hand.
export const AUTH_MESSAGES = {
  missingToken:
    "Accès refusé : le header 'auth-user' doit contenir un token JWT",
  invalidToken: 'Accès refusé : token invalide ou expiré',
  missingUserId: "Accès refusé : le token ne contient pas d'userId",
  notOwner: "Accès refusé : vous n'êtes pas le propriétaire de cette ressource",
  usernameTaken: "Ce nom d'utilisateur est déjà utilisé",
  emailTaken: 'Cette adresse e-mail est déjà utilisée',
  invalidCredentials: "Nom d'utilisateur ou mot de passe incorrect",
  unauthenticated: 'Accès refusé : token Bearer absent, invalide ou expiré',
  userNotFound: "Accès refusé : le compte de ce token n'existe plus",
  insufficientRole: "Accès refusé : votre rôle n'autorise pas cette action",
  cannotViewCv: "Accès refusé : vous n'avez pas accès à ce CV",
};
