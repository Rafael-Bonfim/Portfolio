// Text fields are { en, pt }; description/contribution are lists of paragraphs.
export const projects = [
  {
    id: "negado-pelo-banco",
    title: {
      en: "Negado pelo Banco",
      pt: "Negado pelo Banco",
    },
    description: {
      en: [
        "Integrated Project (API) of the 1st semester of Multiplatform Software Development at Fatec, built by the Time00.dev team of nine students. The goal was to help find regions of Brazil where credit can be offered to people usually turned down by large banks, without ignoring the risk.",
        "We started by auditing RealIT, a project by senior students, to understand its data flow and what could be improved. From there we gathered public data from the Central Bank of Brazil (SCR credit data and Pix) and from IBGE, and calculated risk and market potential indicators for 104 sub-regions. These indicators feed an Opportunity Score from 0 to 100 that is only high when there is both a market and the capacity to pay.",
        "The result is a web dashboard with a risk × opportunity chart, a ranking, a 12-month history, a detail page for each sub-region and side-by-side comparisons. It also has an assistant using the OpenAI API, where anyone can ask in their own words why a region got its score or what sets two regions apart. The answers rely only on the dashboard data, and the assistant declines questions outside that scope.",
      ],
      pt: [
        "Projeto Integrador (API) do 1º semestre de Desenvolvimento de Software Multiplataforma na Fatec, desenvolvido pela equipe Time00.dev, de nove alunos. O objetivo era ajudar a encontrar regiões do Brasil onde é possível oferecer crédito a quem costuma ser recusado pelos grandes bancos, sem ignorar o risco.",
        "Começamos auditando o RealIT, um projeto de alunos veteranos, para entender o fluxo de dados e o que podia ser melhorado. A partir daí, reunimos dados públicos do Banco Central (SCR e Pix) e do IBGE e calculamos indicadores de risco e de potencial de mercado para 104 sub-regiões. Esses indicadores formam um Score de Oportunidade de 0 a 100, que só fica alto quando existem mercado e capacidade de pagamento ao mesmo tempo.",
        "O resultado é um painel web com gráfico de risco × oportunidade, ranking, histórico de 12 meses, ficha de cada sub-região e comparação lado a lado. O painel também tem um assistente com a API da OpenAI: qualquer pessoa pode perguntar, do seu jeito, por que uma região ficou com determinada nota ou o que diferencia duas regiões. As respostas usam só os dados do painel, e o assistente recusa perguntas fora desse tema.",
      ],
    },
    tags: ["Python", "Flask", "React", "MariaDB"],
    tools: ["Python", "Google Colab", "Flask", "MariaDB", "React", "TypeScript", "Chart.js", "OpenAI API", "GitHub Pages", "Scrum"],
    contribution: {
      en: [
        "I was the team's Product Owner. I turned the client's needs into a prioritized backlog, wrote and refined the user stories for each sprint, and kept the team's deliveries aligned with the professors and the partner.",
        "Along the way I reviewed what had already been delivered and pushed for corrections when something wasn't right yet, like the indicator calculations, so the dashboard would show trustworthy numbers at the final presentation.",
      ],
      pt: [
        "Fui o Product Owner da equipe. Transformei as necessidades do cliente em um backlog priorizado, escrevi e refinei as histórias de usuário de cada sprint e mantive as entregas do time alinhadas com os professores e o parceiro.",
        "Ao longo do projeto, revisei o que já tinha sido entregue e puxei correções quando algo ainda não estava certo, como os cálculos dos indicadores, para que o painel mostrasse números confiáveis na apresentação final.",
      ],
    },
    github: "https://github.com/Time00-dev/api1--semestre",
    live: "https://time00-dev.github.io/api1--semestre/",
    images: [
      "/images/negado-pelo-banco/panorama.jpg",
      "/images/negado-pelo-banco/ficha.jpg",
      "/images/negado-pelo-banco/comparacao.jpg",
    ],
  },
  {
    id: "undergraduate-thesis",
    title: {
      en: "Undergraduate Thesis",
      pt: "Trabalho de Conclusão de Curso",
    },
    description: {
      en: [
        "Development of an Expense Note Issuance System for the company Planus Assessoria Empresarial Ltda., created to replace previous software with high costs and operational limitations. The application was developed in Python 3.12, using Tkinter and CustomTkinter to build the graphical interface and MySQL as a relational database.",
        "The system allows the registration and management of clients, events and expense notes, in addition to automatically relating the services provided and generating PDF documents. During development, requirements analysis, data modeling and use case diagrams were applied, ensuring organization and efficiency.",
        "The result was a customized solution that automates administrative processes, reduces manual errors and improves the control of financial information, demonstrating in practice the application of Python technologies in enterprise systems.",
      ],
      pt: [
        "Desenvolvimento de um Sistema de Emissão de Notas de Despesa para a empresa Planus Assessoria Empresarial Ltda., criado para substituir um software anterior com custo alto e limitações operacionais. A aplicação foi desenvolvida em Python 3.12, usando Tkinter e CustomTkinter na interface gráfica e MySQL como banco de dados relacional.",
        "O sistema permite cadastrar e gerenciar clientes, eventos e notas de despesa, além de relacionar automaticamente os serviços prestados e gerar documentos em PDF. Durante o desenvolvimento foram aplicados levantamento de requisitos, modelagem de dados e diagramas de casos de uso, garantindo organização e eficiência.",
        "O resultado foi uma solução personalizada que automatiza processos administrativos, reduz erros manuais e melhora o controle das informações financeiras, mostrando na prática o uso de Python em sistemas empresariais.",
      ],
    },
    tags: ["Python", "MySQL"],
    tools: ["Python 3.12", "Tkinter", "CustomTkinter", "MySQL"],
    contribution: {
      en: [
        "I worked on the integration between the Python application and the MySQL database, developing the functions responsible for managing relationships between the system’s data and ensuring proper communication between the application and the database.",
      ],
      pt: [
        "Trabalhei na integração entre a aplicação Python e o banco de dados MySQL, desenvolvendo as funções responsáveis por gerenciar os relacionamentos entre os dados do sistema e garantir a comunicação correta entre a aplicação e o banco.",
      ],
    },
    github: "https://github.com/rafa2333",
    live: null,
    images: [
      "/images/tcc/tela-adicionar.png",
      "/images/tcc/nota-despesa.png",
    ],
  },
];
