// Crime / Merci
// Aline, Liane , Laine
// Arbre, Barre

function checkAnagrams(dict: string[], search: string): string[] {
	let result: string[] = [];

	dict.forEach((word) => {
		console.log(`Checking on ${word}`);

		const wordChars = word.split("");
		const searchChars = search.split("");

		console.log("wordChars: ", wordChars);
		console.log("searchChars: ", searchChars);

		if (wordChars.length !== searchChars.length) {
			return;
		}

		let isAnagram = false;

		// merci --- crime
		searchChars.forEach((char) => {
			if (!wordChars.includes(char)) {
				isAnagram = false;
				return;
			}
			isAnagram = true;
		});

		if (isAnagram) {
			result.push(word);
		}
	});

	return result;
}

// tests cases
const dict = ["crime", "merci", "aline", "liane", "laine", "arbre", "barre"];

const result1 = checkAnagrams(dict, "merci");
console.log(
	"Searching for merci: found ",
	result1.length,
	`. ${JSON.stringify(result1)}\n`
);

const result2 = checkAnagrams(dict, "laine");
console.log(
	"Searching for laine: found ",
	result2.length,
	`. ${JSON.stringify(result2)}\n`
);
