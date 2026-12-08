const root = document.documentElement;

const projects = [
  {
    title: 'Lexicorm',
    description: 'Bulário eletrônico feito em grupo (com Pablo Henrique e Gabriel Gomes) para o curso Técnico em Enfermagem do Senac Minas Divinópolis. Facilita a busca de medicamentos no celular e na web.',
    tags: ['React Native', 'Node.js', 'MySQL', 'Java Spring Boot'],
    link: 'https://lexicorm.vercel.app/', linkText: 'Ver site',
    repo: 'https://github.com/gabrielgr200/Lexicorm',
    image: 'assets/lex.png', darkImage: 'assets/lexbrab.png'
  },
  {
    title: 'Martinho de Minas 🛒',
    description: 'App que localiza corredores em supermercados, cria rotas otimizadas e destaca promoções no caminho. Fiquei responsável pelo time de DevOps e pela infraestrutura na nuvem.',
    tags: ['React Native', 'Node.js', 'PostgreSQL', 'AWS', 'Docker', 'Kubernetes'],
    link: 'https://projetos-lemon.vercel.app/martinho.html', linkText: 'Dar uma olhada',
    image: 'assets/Martinho de Minas.jpg'
  },
  {
    title: 'Site para e-commerce',
    description: 'Loja de jogos inspirada em Steam, Epic Games e Xbox, feita em cinco dias: cadastro, avaliações, sistema de badges e gerenciamento de conta. Se não abrir, o back-end ou o banco podem estar desligados.',
    tags: ['Vercel', 'Render', 'Responsivo'],
    link: 'https://front-projetotecno.vercel.app/', linkText: 'Ver site',
    repo: 'https://github.com/Fellipexm/front_eccomerce',
    image: 'assets/ecomerce.jpg'
  },
  {
    title: 'Salário Calculadora 💸',
    description: 'Calcula o valor da hora trabalhada a partir do salário mensal e da jornada diária, e converte o resultado para até 40 moedas com câmbio em tempo real.',
    tags: ['Conversão de moedas', 'Câmbio em tempo real'],
    link: 'https://salario-calculator.vercel.app/', linkText: 'Ver site',
    repo: 'https://github.com/Fellipexm/Salario_calculator',
    image: 'assets/salario.jpg'
  },
  {
    title: 'Semáforo para cegos',
    description: 'Dispositivo sem fio que avisa pedestres com deficiência visual, pelo smartphone, quando é seguro atravessar. Envolveu prototipação, modelagem 3D e impressão 3D.',
    tags: ['Arduino', 'Relés', 'Wi-Fi', 'Impressão 3D'],
    link: 'https://projetos-lemon.vercel.app/semafaro.html', linkText: 'Dar uma olhada',
    image: 'assets/semafaro.jpg'
  },
  {
    title: 'Lan House',
    description: 'Lan house montada do zero no curso de TI: crimpagem de cabos, rack com patch panel e switch, configuração das máquinas e de um servidor com HTTP, FTP, DHCP e proxy. O teste final foi uma partida de Counter-Strike em LAN.',
    tags: ['Cabeamento', 'DHCP', 'FTP', 'Proxy'],
    link: 'https://projetos-lemon.vercel.app/', linkText: 'Dar uma olhada',
    image: 'assets/1683327724847.jfif'
  },
  {
    title: 'Seu Tempo',
    description: 'Aplicação web que mostra temperatura e condições do clima de qualquer cidade, com ícones e emojis, e uma aparência que muda conforme o tempo atual.',
    tags: ['Aplicação web'],
    link: 'https://seutempoclima.vercel.app/', linkText: 'Ver site',
    repo: 'https://github.com/Fellipexm/seu_tempo',
    image: 'assets/seutempo.jpg'
  },
  {
    title: 'Receita Times',
    description: 'Plataforma para cadastrar e compartilhar receitas, com categorias, comentários e avaliações. Funciona em qualquer dispositivo.',
    tags: ['Aplicação web'],
    link: 'https://receitatime.vercel.app/', linkText: 'Ver site',
    repo: 'https://github.com/Fellipexm/front_receiitime',
    image: 'assets/receitatimes.jpg'
  },
  {
    title: 'News Letter',
    description: 'Newsletter mensal com as notícias de tecnologia de 2023, criada na minha turma de TI. Ganhou uma edição especial, o "Especial Desenvolvimento", com projetos de vários times.',
    tags: ['Conteúdo', 'Trabalho em equipe'],
    link: 'https://network-news.vercel.app/', linkText: 'Ver site',
    repo: 'https://github.com/VitorAndrey/network-news-site',
    image: 'assets/news.jpg'
  }
];

const lightQuery = () => root.classList.contains('light');
const images = [];

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
}

function link(href, cls, label, icon) {
  const a = el('a', 'btn ' + cls);
  a.href = href; a.target = '_blank'; a.rel = 'noopener';
  if (icon) { const i = document.createElement('ion-icon'); i.setAttribute('name', icon); a.appendChild(i); }
  a.appendChild(document.createTextNode(label));
  return a;
}

const container = document.getElementById('projects');

projects.forEach(p => {
  const card = el('article', 'project');

  const img = el('img');
  img.src = p.image; img.alt = 'Prévia do projeto ' + p.title; img.loading = 'lazy';
  if (p.darkImage) images.push({ img, light: p.image, dark: p.darkImage });
  card.appendChild(img);

  const body = el('div', 'body');
  body.appendChild(el('h2', '', p.title));
  body.appendChild(el('p', '', p.description));

  if (p.tags && p.tags.length) {
    const ul = el('ul', 'chips');
    p.tags.forEach(t => ul.appendChild(el('li', '', t)));
    body.appendChild(ul);
  }

  const actions = el('div', 'actions');
  actions.appendChild(link(p.link, 'primary', p.linkText));
  if (p.repo) actions.appendChild(link(p.repo, 'ghost', 'GitHub', 'logo-github'));
  body.appendChild(actions);

  card.appendChild(body);
  container.appendChild(card);
});

function applyTheme(light) {
  root.classList.toggle('light', light);
  images.forEach(o => { o.img.src = light ? o.light : o.dark; });
}

document.getElementById('switch').addEventListener('click', () => {
  const light = !lightQuery();
  applyTheme(light);
  try { localStorage.setItem('tema', light ? 'light' : 'dark'); } catch (e) {}
});

let saved = null;
try { saved = localStorage.getItem('tema'); } catch (e) {}
applyTheme(saved ? saved === 'light' : window.matchMedia('(prefers-color-scheme: light)').matches);