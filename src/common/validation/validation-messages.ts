export const VALIDATION_MESSAGES = {
  required: 'Le champ $property est obligatoire',
  isString: 'Le champ $property doit être une chaîne de caractères',
  minLength:
    'Le champ $property doit contenir au moins $constraint1 caractères',
  maxLength: 'Le champ $property doit contenir au plus $constraint1 caractères',
  isEnum:
    "Le champ $property doit avoir l'une des valeurs suivantes : $constraint2",
  isInt: 'Le champ $property doit être un nombre entier',
  min: 'Le champ $property doit être supérieur ou égal à $constraint1',
  max: 'Le champ $property doit être inférieur ou égal à $constraint1',
  isEmail: 'Le champ $property doit être une adresse email valide',
  isArray: 'Le champ $property doit être une liste',
  cin: 'Le champ $property doit contenir exactement 8 chiffres',
};

// Thrown by hand in services, so class-validator placeholders do not apply here.
export const notFoundMessage = (id: number) =>
  `Aucun élément ne correspond à l'id ${id}`;

export const AUTH_MESSAGES = {
  cannotAccess: 'Vous ne pouvez pas accéder à cette ressource',
  notOwner: 'Cet élément appartient à un autre utilisateur',
  alreadyTaken: "Ce nom d'utilisateur ou cet email est déjà utilisé",
  badCredentials: "Nom d'utilisateur ou mot de passe incorrect",
  forbiddenRole: "Votre rôle ne vous permet pas d'accéder à cette ressource",
};
