# 🦘 VitaPulse — Plataforma de Saúde, Treino & Performance

Aplicação web responsiva voltada para **Personal Trainers e Alunos**, com o mascote oficial **Kango 3D**, permitindo prescrição e registro de treinos com evolução de carga, plano alimentar e suplementação, leitura de métricas de smartwatch, acompanhamento de peso e medidas, conselheiro adaptativo de rotina (**Kango AI**), Landing Page comercial e relatórios periódicos.

---

## 📁 Estrutura do Repositório

```text
vitapulse/
├── index.html                  # Aplicação principal (Modo Aluno & Modo Personal)
├── landing.html                # Landing Page comercial (5,00 € Aluno / 7,00 €/mês Personal)
├── css/
│   └── style.css               # Estilos responsivos e Tema Claro/Escuro
├── js/
│   ├── data.js                 # Estado inicial, ilustrações SVG e persistência localStorage
│   ├── charts.js               # Gráficos interativos com Chart.js
│   └── app.js                  # Lógica de treinos, nutrição, medidas, relatórios e Kango AI
├── assets/
│   └── kango.png               # Mascote oficial Kango 3D em alta resolução
├── docs/
│   ├── manual.html             # Central de Manuais
│   ├── manual-aluno.html       # Manual completo do Aluno (Com/Sem Personal e Vinculação)
│   └── manual-personal.html    # Manual completo do Personal Trainer
├── .gitignore
├── LICENSE
└── README.md
```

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
