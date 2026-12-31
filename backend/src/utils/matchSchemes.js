// Same keyword rules as client/src/pages/Assistant.jsx
const rules = [
  { cat: 'Farming', re: /किसान|farm|kisan|crop|फसल|कृषि|விவசாய|రైతు|শেত|ખેડૂત|ರೈತ/ },
  { cat: 'Pension', re: /pension|पेंशन|ओल्ड|பென்ஷன்/ },
  { cat: 'Health', re: /health|स्वास्थ्य|इलाज|ayushman|आयुष्मान|ஆயுஷ்மான்/ },
];

export function matchCategories(text) {
  const t = text.toLowerCase();
  return rules.filter((r) => r.re.test(t)).map((r) => r.cat);
}
