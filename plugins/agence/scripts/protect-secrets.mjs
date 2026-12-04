// Hook PreToolUse : empêche Claude d'écrire dans les fichiers de secrets.
// Code de sortie 2 = action bloquée, le message est renvoyé à Claude.
let input = "";
process.stdin.on("data", (c) => (input += c));
process.stdin.on("end", () => {
  let filePath = "";
  try {
    filePath = JSON.parse(input)?.tool_input?.file_path ?? "";
  } catch {
    process.exit(0);
  }
  const name = filePath.split(/[\\/]/).pop() ?? "";
  const isEnv = /^\.env(\..+)?$/.test(name) && !/\.(example|sample|template)$/.test(name);
  const isKey = /\.(pem|key|p12)$/.test(name) || /^id_(rsa|ed25519)/.test(name);
  if (isEnv || isKey) {
    console.error(
      `Bloqué par Agence OS : "${name}" contient des secrets. ` +
        `Modifie plutôt .env.example et demande à l'humain de renseigner les vraies valeurs.`
    );
    process.exit(2);
  }
  process.exit(0);
});
