/**
 * Language-neutral values you can reference inside any translation with the
 * {token} syntax, e.g. the dictionary entry "home.greeting" → "Salut, je suis
 * {name}." resolves {name} from here.
 *
 * Edit these in one place; they apply everywhere the token is used. You can
 * also pass one-off values at call time: translate("footer.copyright", { year }).
 */
export const variables = {
	name: "Quentin",
	country: "France",
	email: "dev@qqtinworks.fr",
};

export type VariableName = keyof typeof variables;
