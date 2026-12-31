export const languages = [
  { code: 'en-IN', lang: 'en', dir: 'ltr', native: 'English', english: '', sample: 'Which farm support can I get?' },
  { code: 'hi-IN', lang: 'hi', dir: 'ltr', native: 'हिन्दी', english: 'Hindi', sample: 'मुझे किसानों के लिए कौन-सी मदद मिल सकती है?' },
  { code: 'bn-IN', lang: 'bn', dir: 'ltr', native: 'বাংলা', english: 'Bengali', sample: 'কৃষকদের জন্য সরকারি প্রকল্প' },
  { code: 'te-IN', lang: 'te', dir: 'ltr', native: 'తెలుగు', english: 'Telugu', sample: 'రైతుల కోసం ప్రభుత్వ పథకాలు' },
  { code: 'mr-IN', lang: 'mr', dir: 'ltr', native: 'मराठी', english: 'Marathi', sample: 'शेतकऱ्यांसाठी सरकारी योजना' },
  { code: 'ta-IN', lang: 'ta', dir: 'ltr', native: 'தமிழ்', english: 'Tamil', sample: 'விவசாயிகளுக்கான அரசு திட்டங்கள்' },
  { code: 'ur-IN', lang: 'ur', dir: 'rtl', native: 'اردو', english: 'Urdu', sample: 'کسانوں کے لیے سرکاری اسکیمیں' },
  { code: 'gu-IN', lang: 'gu', dir: 'ltr', native: 'ગુજરાતી', english: 'Gujarati', sample: 'ખેડૂતો માટે સરકારી યોજનાઓ' },
  { code: 'kn-IN', lang: 'kn', dir: 'ltr', native: 'ಕನ್ನಡ', english: 'Kannada', sample: 'ರೈತರಿಗಾಗಿ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು' },
  { code: 'ml-IN', lang: 'ml', dir: 'ltr', native: 'മലയാളം', english: 'Malayalam', sample: 'കർഷകർക്കുള്ള സർക്കാർ പദ്ധതികൾ' },
  { code: 'or-IN', lang: 'or', dir: 'ltr', native: 'ଓଡ଼ିଆ', english: 'Odia', sample: 'ଚାଷୀଙ୍କ ପାଇଁ ସରକାରୀ ଯୋଜନା' },
  { code: 'pa-IN', lang: 'pa', dir: 'ltr', native: 'ਪੰਜਾਬੀ', english: 'Punjabi', sample: 'ਕਿਸਾਨਾਂ ਲਈ ਸਰਕਾਰੀ ਯੋਜਨਾਵਾਂ' },
  { code: 'as-IN', lang: 'as', dir: 'ltr', native: 'অসমীয়া', english: 'Assamese', sample: 'কৃষকৰ বাবে চৰকাৰী আঁচনি' },
  { code: 'mai-IN', lang: 'mai', dir: 'ltr', native: 'मैथिली', english: 'Maithili', sample: 'किसान के लेल सरकारी योजना' },
];

export const getLanguage = (code) =>
  languages.find((l) => l.code === code) || languages[0];
