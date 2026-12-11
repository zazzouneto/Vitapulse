# 🦘 VitaPulse — Plataforma de Saúde, Treino & Performance

Aplicação web responsiva voltada para **Personal Trainers e Alunos**, com o mascote oficial **Kango 3D**, permitindo prescrição e registro de treinos com evolução de carga, plano alimentar e suplementação, leitura de métricas de smartwatch, acompanhamento de peso e medidas, conselheiro adaptativo de rotina (**Kango AI**), Landing Page comercial e relatórios periódicos.

---

## 📁 Estrutura do Repositório

```text
vitapulse/
├── index.html                  # Entrada: criar conta de Personal, entrar com código, treinar sozinho ou ver demonstração
├── aluno.html                  # App do Aluno (Hoje, Treino, Nutrição, Medidas, Relatórios, Perfil)
├── personal.html               # App do Personal (Alunos, Prescrever, Avaliações, Relatórios, Alunos & conta)
├── landing.html                # Página de apresentação
├── manifest.webmanifest        # App instalável (PWA)
├── sw.js                       # Funciona sem internet
├── firestore.rules             # Regras de segurança do Firestore (colar na consola do Firebase)
├── css/app.css · css/style.css
├── js/
│   ├── data.js                 # Estado, dados de demonstração e ilustrações
│   ├── cloud.js                # Sincronização Firebase + códigos de acesso (FB_CONFIG fica aqui)
│   ├── common.js               # Cálculos, gráficos SVG, Kango, instalação
│   ├── aluno.js · personal.js
├── icons/                      # Ícones do app (Kango)
├── assets/                     # kango.png, aluno.svg
└── docs/                       # Manuais
```

## Como funciona

- **Personal** cria a conta, cadastra alunos, monta treino e dieta e gera para cada aluno um **código de acesso / QR** (válido 7 dias).
- **Aluno** entra com o código (ou pelo link do WhatsApp) e recebe o plano; o que marca, regista e mede volta para o Personal.
- Também dá para **treinar sozinho**; ao vincular mais tarde, os registos vão junto.
- Cada aparelho entra de forma anónima no Firebase; os dados ficam em `trainers/{id}` e só os aparelhos ligados os veem (ver `firestore.rules`).

## Ligar a nuvem (Firebase)

1. Em <https://console.firebase.google.com> crie o projeto **vitapulse** (o Google Analytics é opcional).
2. **Authentication → Começar → Método de login → Anónimo → Ativar.**
3. **Authentication → Definições → Domínios autorizados → Adicionar** `impactforce.pt` (e `zazzouneto.github.io`).
4. **Firestore Database → Criar base de dados** (modo de produção, região `europe-west`).
5. **Firestore → Regras:** cole o conteúdo de `firestore.rules` e clique em **Publicar**.
6. **Definições do projeto → As suas apps → Web (</>)**, registe a app e copie o objeto `firebaseConfig` para `FB_CONFIG` em `js/cloud.js`.

Sem `FB_CONFIG` o app funciona só no aparelho (contas locais e demonstração).


---

## 🚀 Como Atualizar ou Publicar no GitHub

Se você já criou o repositório no GitHub, basta substituir os arquivos locais pelos desta pasta e enviar:

```bash
git add .
git commit -m "feat: atualiza mascote Kango 3D, landing page e manuais"
git push origin main
```

Se estiver criando agora do zero:

```bash
git init
git add .
git commit -m "feat: estrutura completa do VitaPulse com Kango 3D"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/vitapulse.git
git push -u origin main
```
