# 🦘 VitaPulse — Plataforma de Saúde, Treino & Performance

Aplicação web responsiva voltada para **Personal Trainers e Alunos**, com o mascote oficial **Kango 3D**, permitindo prescrição e registro de treinos com evolução de carga, plano alimentar e suplementação, leitura de métricas de smartwatch, acompanhamento de peso e medidas, conselheiro adaptativo de rotina (**Kango AI**), Landing Page comercial e relatórios periódicos.

---

## 📁 Estrutura do Repositório

```text
vitapulse/
├── index.html                  # Entrada: escolher "Sou Aluno" ou "Sou Personal"
├── aluno.html                  # App do Aluno (Hoje, Treino, Nutrição, Medidas, Relatórios, Perfil)
├── personal.html               # App do Personal (Alunos, Prescrever, Avaliações, Relatórios, Convites)
├── landing.html                # Landing Page comercial (5,00 € Aluno / 7,00 €/mês Personal)
├── css/
│   ├── app.css                 # Estilo das duas versões do app (claro/escuro)
│   └── style.css               # Estilo da landing page e dos manuais
├── js/
│   ├── data.js                 # Dados de demonstração, ilustrações e persistência (localStorage)
│   ├── common.js               # Cálculos, gráficos SVG, Kango e funções partilhadas
│   ├── aluno.js                # Lógica da versão Aluno
│   └── personal.js             # Lógica da versão Personal
├── assets/
│   └── kango.png               # Mascote oficial Kango 3D
├── docs/
│   ├── manual.html             # Central de Manuais
│   ├── manual-aluno.html       # Manual do Aluno
│   └── manual-personal.html    # Manual do Personal Trainer
├── .gitignore
├── LICENSE
└── README.md
```

> As duas versões partilham os mesmos dados no navegador: o que o Personal prescreve em `personal.html` aparece para o aluno em `aluno.html`.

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
