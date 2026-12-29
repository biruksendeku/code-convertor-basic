function convertLines(code, convertLine) {
  return code.split('\n').map(convertLine).join('\n');
}

function convertJavascriptLine(line) {
  const comment = line.match(/^(\s*)\/\/(.*)$/);
  if (comment) {
    return `${comment[1]}#${comment[2]}`;
  }

  const output = line.match(/^(\s*)console\.log\((.*)\);?\s*$/);
  if (output) {
    return `${output[1]}print(${output[2]})`;
  }

  const declaration = line.match(
    /^(\s*)(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*(.+?);?\s*$/,
  );
  if (declaration) {
    return `${declaration[1]}${declaration[2]} = ${declaration[3]}`;
  }

  return line;
}

function convertPythonLine(line) {
  const comment = line.match(/^(\s*)#(.*)$/);
  if (comment) {
    return `${comment[1]}//${comment[2]}`;
  }

  const output = line.match(/^(\s*)print\((.*)\)\s*$/);
  if (output) {
    return `${output[1]}console.log(${output[2]});`;
  }

  const assignment = line.match(
    /^(\s*)([A-Za-z_]\w*)\s*=(?!=)\s*(.+?)\s*$/,
  );
  if (assignment) {
    return `${assignment[1]}let ${assignment[2]} = ${assignment[3]};`;
  }

  return line;
}

export function convertCode(code, sourceLanguage, targetLanguage) {
  if (sourceLanguage === targetLanguage) {
    return code;
  }

  if (sourceLanguage === 'javascript' && targetLanguage === 'python') {
    return convertLines(code, convertJavascriptLine);
  }

  if (sourceLanguage === 'python' && targetLanguage === 'javascript') {
    return convertLines(code, convertPythonLine);
  }

  throw new Error(`Unsupported conversion: ${sourceLanguage} to ${targetLanguage}`);
}
