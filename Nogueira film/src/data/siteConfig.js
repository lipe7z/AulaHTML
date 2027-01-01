export const VIDEOS = [
      { id: 'limonada', arquivo: 'limonada', capa: 'limonada', categoria: 'historias', categoriaLabel: 'Histórias para Redes',
        titulo: 'A Limonada — Tudo Vendido', resumo: 'Uma menina vende limonada e um cliente muda o dia da família.', duracao: '0:25', views: '30 mil visualizações' },
      { id: 'leilao-virada', views: '24 mil visualizações', arquivo: 'leilao-virada', capa: 'leilao', categoria: 'historias', categoriaLabel: 'Histórias para Redes',
        titulo: 'O Leilão — A Virada', resumo: 'Uma virada de cena em um leilão de arte.', duracao: '0:20' },
      { id: 'vo-dancarina', arquivo: 'vo-dancarina', capa: 'vo', categoria: 'historias', categoriaLabel: 'Histórias para Redes',
        titulo: 'A Vó que Dança', resumo: 'Humor em família com uma vó que dança.', duracao: '0:14' }
    ];

    /**
     * CONFIGURAÇÃO CENTRAL EDITÁVEL
     * Altere aqui contatos, preços opcionais, textos do FAQ e depoimentos reais.
     */
    export const SITE_CONFIG = {
      VIDEO_BASE_URL: './videos/',
      brandName: 'Nogueira Film',
      siteUrl: 'https://{{DOMINIO}}/', // DEPLOY: substitua pelo domínio real
      whatsapp: '5535991340036', // Somente números com DDI + DDD
      whatsappDisplay: '(35) 99134-0036',
      instagramHandle: '@nogueira.film',
      instagramUrl: 'https://instagram.com/nogueira.film',
      defaultMessage: 'Olá! Quero saber sobre o curso de vídeos com IA.',

      messages: {
        header: 'Olá! Quero saber sobre o curso de vídeos com IA.',
        hero: 'Olá! Quero entrar no curso de vídeos com IA.',
        ctaFinal: 'Olá! Quero começar o curso de vídeos com IA.',
        footer: 'Olá! Tenho uma dúvida sobre o curso.'
      },

      showPrices: true,
      planos: [
        {
          id: 'curso',
          destaque: true,
          tag: 'Acesso ao curso',
          badge: 'Lançamento',
          titulo: 'Curso de Vídeos com IA',
          ideal: 'Para quem quer criar vídeos como os desta página.',
          preco: 'R$ 35',
          observacaoPreco: 'Preço de lançamento.',
          itens: ['Ideia e roteiro', 'Personagem 3D', 'Cenas e animação', 'Voz e fala', 'Legendas', 'Edição e publicação'],
          ctaLabel: 'Quero entrar no curso',
          whatsappMsg: 'Olá! Quero entrar no Curso de Vídeos com IA. Vi o preço de lançamento de R$ 35.'
        }
      ],

      faqParams: {
        prazo: 'Não. O curso vai do roteiro até a publicação, passo a passo.',
        formatos: 'Não. Os vídeos são criados com IA, como os exemplos desta página.',
        revisoes: 'Algumas ferramentas de IA limitam o uso gratuito ou cobram assinatura, à parte do curso. Pergunte quais são usadas antes de comprar.',
        direitos: 'O curso ensina a produzir os vídeos. Não prometemos ganhos nem visualizações.',
        materiais: 'O acesso é combinado pelo WhatsApp na hora da compra.',
        orcamento: 'Sim. Em compras pela internet, você pode desistir em até 7 dias e receber o valor de volta (art. 49 do Código de Defesa do Consumidor).'
      },

      // Depoimentos reais (mantenha vazio até ter clientes reais; basta adicionar objetos para exibir)
      depoimentos: [],

      videos: VIDEOS
    };

    VIDEOS.forEach((v) => {
      v.status = 'publicado';
      v.src = `${SITE_CONFIG.VIDEO_BASE_URL}${v.arquivo}.mp4`;
      v.poster = `${SITE_CONFIG.VIDEO_BASE_URL}poster-${v.capa}.webp`;
      v.whatsappMsg = `Quero aprender a fazer vídeos como "${v.titulo}". Pode me falar do curso?`;
    });

    
export const MODULES = [
  {
    "icone": "<path d=\"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z\"></path>\n                  <path d=\"M14 2v6h6\"></path>\n                  <path d=\"M8 13h8\"></path>\n                  <path d=\"M8 17h5\"></path>",
    "titulo": "Ideia e roteiro",
    "desc": "Gancho nos primeiros segundos e reviravolta no final."
  },
  {
    "icone": "<path d=\"m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z\"></path>\n                  <path d=\"m12 12 8-4.5\"></path>\n                  <path d=\"M12 12v9\"></path>\n                  <path d=\"M12 12 4 7.5\"></path>",
    "titulo": "Personagem 3D",
    "desc": "Criar um personagem e manter a aparência entre as cenas."
  },
  {
    "icone": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"></rect>\n                  <path d=\"M3 10h18\"></path>\n                  <path d=\"m8 4 3 6\"></path>\n                  <path d=\"m14 4 3 6\"></path>\n                  <path d=\"m10.5 13 4 2.5-4 2.5V13Z\"></path>",
    "titulo": "Cenas e animação",
    "desc": "Transformar imagens em cenas com movimento."
  },
  {
    "icone": "<rect x=\"9\" y=\"2.5\" width=\"6\" height=\"11\" rx=\"3\"></rect>\n                  <path d=\"M5 10.5a7 7 0 0 0 14 0\"></path>\n                  <path d=\"M12 17.5v4\"></path>\n                  <path d=\"M8.5 21.5h7\"></path>",
    "titulo": "Voz e fala",
    "desc": "Diálogos em português que combinam com os personagens."
  },
  {
    "icone": "<rect x=\"2.5\" y=\"5\" width=\"19\" height=\"14\" rx=\"2.5\"></rect>\n                  <path d=\"M7 11.5h4.5\"></path>\n                  <path d=\"M14 11.5h3\"></path>\n                  <path d=\"M7 15h3\"></path>\n                  <path d=\"M12.5 15h4.5\"></path>",
    "titulo": "Legendas",
    "desc": "Palavras grandes e centralizadas, como nos exemplos."
  },
  {
    "icone": "<circle cx=\"6\" cy=\"6\" r=\"2.5\"></circle>\n                  <circle cx=\"6\" cy=\"18\" r=\"2.5\"></circle>\n                  <path d=\"M20 4 8.1 15.9\"></path>\n                  <path d=\"M14.5 14.5 20 20\"></path>\n                  <path d=\"M8.1 8.1 12 12\"></path>",
    "titulo": "Edição e publicação",
    "desc": "Cortes, ritmo e postagem em Reels, TikTok e Shorts."
  }
];
export const FAQ = [
  {
    "key": "prazo",
    "pergunta": "Preciso saber editar ou animar?"
  },
  {
    "key": "formatos",
    "pergunta": "Preciso de câmera ou ator?"
  },
  {
    "key": "revisoes",
    "pergunta": "As ferramentas de IA são pagas?"
  },
  {
    "key": "direitos",
    "pergunta": "Vou ganhar dinheiro com isso?"
  },
  {
    "key": "materiais",
    "pergunta": "Como recebo o acesso?"
  },
  {
    "key": "orcamento",
    "pergunta": "Posso desistir da compra?"
  }
];
