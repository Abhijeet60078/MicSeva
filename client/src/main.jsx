import {createRoot} from 'react-dom/client';
import {App} from './App.jsx';
import {loadSchemes} from './services/api.js';
import {schemes} from './data/schemes.js';
import './styles/index.css';

loadSchemes(schemes).finally(()=>createRoot(document.getElementById('root')).render(<App/>));
