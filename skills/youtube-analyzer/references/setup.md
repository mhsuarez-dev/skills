# Setup Inicial de `gemini-api` CLI (Una Sola Vez)

Cada usuario usa su propia clave de [Google AI Studio](https://aistudio.google.com/apikey) en su *keychain* local (nunca en el chat ni en el repo):

- **Instalar CLI**:
  - Windows (PowerShell): `iwr -useb https://raw.githubusercontent.com/google-gemini/gemini-api-cli/main/scripts/install.ps1 | iex`
  - macOS / Linux: `curl -fsSL https://raw.githubusercontent.com/google-gemini/gemini-api-cli/main/scripts/install.sh | bash`
- **Configurar clave**:
  ```bash
  gemini-api configure --api-key "TU_API_KEY"
  gemini-api whoami
  ```
