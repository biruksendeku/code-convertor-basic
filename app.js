import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { convertCode } from './lib/converter.js';

const app = express();
const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const languages = ['javascript', 'python'];

app.set('view engine', 'ejs');
app.set('views', path.join(currentDirectory, 'views'));
app.use(express.static(path.join(currentDirectory, 'public')));
app.use(express.urlencoded({ extended: false, limit: '100kb' }));

function renderHome(response, values = {}, status = 200) {
  response.status(status).render('index', {
    title: 'Code Converter',
    sourceLanguage: values.sourceLanguage || 'javascript',
    targetLanguage: values.targetLanguage || 'python',
    code: values.code || '',
    error: values.error || '',
    result: values.result || '',
  });
}

app.get('/', (request, response) => {
  renderHome(response);
});

app.post('/', (request, response) => {
  const { sourceLanguage, targetLanguage, code } = request.body;
  const values = { sourceLanguage, targetLanguage, code };

  if (!languages.includes(sourceLanguage) || !languages.includes(targetLanguage)) {
    return renderHome(response, { ...values, error: 'Choose a supported language.' }, 400);
  }

  if (sourceLanguage === targetLanguage) {
    return renderHome(response, { ...values, error: 'Choose two different languages.' }, 400);
  }

  if (typeof code !== 'string' || !code.trim()) {
    return renderHome(response, { ...values, error: 'Enter some code to convert.' }, 400);
  }

  renderHome(response, {
    ...values,
    result: convertCode(code, sourceLanguage, targetLanguage),
  });
});

export default app;
