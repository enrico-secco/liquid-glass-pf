/**
 * Client work em português (pt-BR). Mesma estrutura de client-work.ts,
 * que é a fonte em inglês: os tipos vêm de lá, então uma chave a mais ou a
 * menos quebra o type check. Fatos e números são os mesmos do inglês.
 *
 * Só importa *tipos* de client-work.ts (que importa este arquivo), para
 * não criar um ciclo de módulos em tempo de execução.
 */

import { workShots } from "@/content/work-shots";
import type { ClientProject, ClientWorkCopy } from "@/content/client-work";

const j = workShots.jipes;
const e = workShots.esiosecco;

export const clientWorkCopyPt: ClientWorkCopy = {
  eyebrow: "Clientes",
  sectionTitle: "Clientes",
  intro:
    "Dois sites que desenhei e desenvolvi para empresas de Londrina, os dois em produção.",
  readCaseStudy: "Ver estudo de caso",
  caseStudy: "estudo de caso",
  visitSite: "Ver site",
  backToWork: "Voltar aos projetos",
  nextProject: "Próximo projeto",
  meta: { client: "Cliente", year: "Ano", role: "Papel", type: "Tipo", site: "Site no ar" },
  sections: {
    context: "Contexto",
    built: "O que eu fiz",
    architecture: "Arquitetura",
    stack: "Stack",
    phones: "No celular",
  },
  livePreview: {
    open: "Abrir prévia ao vivo",
    hint: "Carrega o site real dentro desta página",
    close: "Fechar prévia",
    frameTitle: (domain: string) => `Prévia ao vivo de ${domain}`,
  },
};

export const clientProjectsPt: ClientProject[] = [
  {
    slug: "jipes",
    client: "Jipes.com.br",
    title: "Jipes.com.br, loja de jipes e 4x4",
    summary:
      "Site de uma loja de jipes que mostra o estoque na primeira tela em cerca de 0,8\u00a0s num celular de entrada. A própria loja cuida dele por um painel.",
    url: "https://jipes.com.br",
    domain: "jipes.com.br",
    year: "2026",
    role: "Design e desenvolvimento",
    type: "Site da loja · painel · 3D",
    tech: ["Next.js 16", "React 19", "TypeScript", "Three.js", "Supabase", "Cloudflare Workers", "R2"],
    cover: {
      full: { ...j["home-full"], alt: "A home inteira do jipes.com.br: destaque com jipes em evidência, carrossel do estoque, categorias, faixa de trilha, como comprar e contato" },
      mobile: { ...j["home-mobile"], alt: "Home do jipes.com.br no celular" },
      desktop: { ...j["home-desktop"], alt: "Home do jipes.com.br: “Jipes e 4x4 à venda em Londrina” com três jipes em destaque, dispostos como cartas" },
    },
    stats: [
      { value: "~0,8 s", label: "primeira tela num Android de entrada, em 4G lento" },
      { value: "~650 KB", label: "a home inteira, rolada até o fim" },
      { value: "1–2 min", label: "do “Publicar” no painel até o site no ar" },
      { value: "620 KB", label: "modelo 3D, antes 2,8 MB (glTF + meshopt)" },
    ],
    context: [
      "A Jipes.com.br vende jipes e 4x4 num pátio em Londrina. O site precisava mostrar o estoque real, com fotos, preços e um botão de WhatsApp, já na primeira tela de um celular com 4G fraco. A loja também precisava cadastrar e editar carros sem depender de um desenvolvedor.",
      "A primeira versão abria com o Willys em 3D e levava de 3 a 5 s para carregar num celular de entrada. Levei o 3D para uma página própria e montei a home em torno do estoque. A primeira tela caiu para cerca de 0,8 s no mesmo aparelho.",
    ],
    features: [
      {
        id: "home",
        kicker: "01 / Home",
        title: "O estoque na primeira tela",
        body: "A home é HTML puro. A primeira tela tem texto e três fotos do estoque, e o código das animações (GSAP e Lenis) só carrega depois que a página aparece. No site em produção, num Android de entrada com a CPU 4× mais lenta e 4G lento, a primeira tela fica pronta em cerca de 0,8 s.",
        desktop: { ...j["home-desktop"], alt: "Home do jipes.com.br no computador" },
        mobile: { ...j["home-mobile"], alt: "Home do jipes.com.br no celular" },
        path: "jipes.com.br",
      },
      {
        id: "estoque",
        kicker: "02 / Estoque",
        title: "Filtros que dá para compartilhar",
        body: "O visitante filtra por tipo, marca, preço, ano, combustível, tração e câmbio. Um filtro só aparece quando o estoque tem pelo menos duas opções para ele, e as contagens se ajustam conforme a escolha. Os filtros ficam na URL, então um link mandado no WhatsApp abre com os mesmos filtros: um script inline de uma linha aplica tudo antes da primeira pintura, e o React assume quando carrega.",
        desktop: { ...j["estoque-desktop"], alt: "A página /estoque filtrada por jipes de trilha" },
        mobile: { ...j["estoque-mobile"], alt: "O estoque filtrado no celular" },
        path: "jipes.com.br/estoque?f=trilha",
      },
      {
        id: "car",
        kicker: "03 / Páginas dos carros",
        title: "Uma página para cada carro",
        body: "Cada carro publicado tem página própria, inclusive os vendidos. Ela tem galeria com swipe e fotos de 2048 px em tela cheia, o preço, um botão “Tenho interesse” que abre o WhatsApp com o carro e o link já preenchidos, a ficha técnica e carros parecidos. Cada página tem título, descrição e imagem de compartilhamento próprios para WhatsApp e Google, além de dados schema.org do tipo Car. As fotos são redimensionadas antes, em quatro larguras, em AVIF com WebP ou JPEG de reserva.",
        desktop: { ...j["car-desktop"], alt: "Página de um carro no jipes.com.br: galeria, preço e botão de interesse" },
        mobile: { ...j["car-mobile"], alt: "Página de um carro no celular" },
        path: "jipes.com.br/estoque/willys-1972",
      },
      {
        id: "panel",
        kicker: "04 / Painel da loja",
        title: "O painel da loja",
        body: "A loja entra com login e gerencia todos os carros, rascunhos incluídos: o status, quais três carros ficam em destaque na home e se cada um aparece no site. Cada toque salva na hora. Para cadastrar um carro, a equipe escolhe fotos da galeria ou tira com a câmera, e o navegador redimensiona e envia as imagens enquanto o formulário ainda está sendo preenchido. O que foi digitado fica no navegador até o salvamento dar certo. O “Publicar” dispara um build de produção por um deploy hook do Workers Builds, e o painel avisa quando a nova versão está no ar.",
        // Capturados do painel rodando localmente com um Supabase simulado:
        // carros, preços e fotos são do estoque público, nunca do painel de
        // produção nem do banco.
        desktop: { ...j["panel-list"], alt: "A lista de carros do painel: destaques primeiro, cada um com status, posição de destaque, chave de aparecer no site e botão Divulgar" },
        mobile: { ...j["panel-form"], alt: "Editando um carro no celular: escolher fotos ou tirar uma, arrastar para reordenar, a primeira é a capa" },
        path: "jipes.com.br/admin",
      },
      {
        id: "divulgar",
        kicker: "05 / Redes sociais",
        title: "Posts para redes sociais pelo painel",
        body: "Para um carro salvo, o painel desenha num canvas as imagens do carrossel do Instagram (1080×1350), do story (1080×1920) e do WhatsApp (1080×1080). A loja escolhe as fotos. A primeira vira uma capa com o preço e o número dos dois vendedores, e as outras recebem o logo num canto. O “Compartilhar” abre a folha de compartilhamento do celular com todas elas, e o “Baixar” salva o conjunto, em .zip no caso do carrossel. As imagens são geradas no próprio aparelho e não ficam guardadas em lugar nenhum.",
        // Mesmo ambiente simulado do painel; nome e número dos vendedores nas
        // capas foram trocados por marcadores.
        desktop: { ...j["divulgar"], alt: "A página Divulgar: as fotos escolhidas e as capas do carrossel, do story e do WhatsApp, com o carro, o preço e o logo" },
        mobile: { ...j["divulgar-mobile"], alt: "A capa do carrossel do Instagram no celular, com Compartilhar, Baixar e Copiar legenda" },
        path: "jipes.com.br/admin/divulgar",
      },
      {
        id: "willys",
        kicker: "06 / 3D",
        title: "Um Willys CJ-5 em tempo real",
        body: "Modelei o jipe de forma procedural no Blender, sem interface, a partir das medidas reais do CJ-5. Exportei em glTF com meshopt (de 2,8 MB para 620 KB) e renderizei com Three.js. Dá para girar o modelo, tocar nos pontos de interação para baixar o para-brisa ou piscar os faróis, e trocar a cor. Ao rolar a página, o jipe anda cerca de 15 m por uma trilha e passa por uma poça de lama que reflete o carro.",
        desktop: { ...j["willys-desktop"], alt: "A página do Willys CJ-5 em 3D à noite, com pontos de interação e o seletor de cor" },
        mobile: { ...j["willys-mobile"], alt: "A página do Willys em 3D no celular" },
        path: "jipes.com.br/willys",
        link: { label: "Dirigir o Willys", href: "https://jipes.com.br/willys" },
        highlight: true,
      },
    ],
    architecture: [
      { label: "Renderização", value: "Export estático do Next.js 16. Cada página é um arquivo, e nada roda num servidor quando alguém visita." },
      { label: "Hospedagem", value: "Um Cloudflare Worker serve os arquivos. O único código de servidor é o /api/*, para envio de fotos e publicação, validado contra o login do Supabase." },
      { label: "Dados", value: "O estoque é lido do Supabase no build, e as regras do banco só devolvem carros publicados para a chave pública." },
      { label: "Fotos", value: "Cloudflare R2, com cortes prontos em 400/800/1200/2048 px em AVIF e um formato de reserva, escolhidos por um loader próprio do next/image." },
      { label: "Fluxo", value: "Link de preview para cada branch, varredura de segredos (gitleaks) em todo pull request e 301 para cada endereço antigo do WordPress." },
    ],
    phones: [
      { ...j["home-mobile"], alt: "Home no celular" },
      { ...j["estoque-mobile"], alt: "Estoque filtrado no celular" },
      { ...j["car-mobile"], alt: "Página de um carro no celular" },
      { ...j["willys-mobile"], alt: "Willys em 3D no celular" },
    ],
    livePreview: true,
  },
  {
    slug: "esiosecco",
    client: "Esio Secco Despachante",
    title: "Esio Secco Despachante, documentação veicular",
    summary:
      "Landing page de um despachante Detran/PR em Londrina. Cada botão abre o WhatsApp com o pedido já escrito.",
    url: "https://esioseccodespachante.com.br",
    domain: "esioseccodespachante.com.br",
    year: "2026",
    role: "Design e desenvolvimento",
    type: "Landing page",
    tech: ["HTML", "CSS", "JavaScript", "Cloudflare Workers"],
    cover: {
      full: { ...e["home-full"], alt: "A página inteira do esioseccodespachante.com.br: destaque, serviços, assinatura eletrônica, sobre, formulário de pedido, como funciona, dúvidas e contato" },
      mobile: { ...e["home-mobile"], alt: "esioseccodespachante.com.br no celular" },
      desktop: { ...e["home-desktop"], alt: "Destaque do esioseccodespachante.com.br: “Documentação veicular resolvida.”" },
    },
    stats: [
      { value: "0", label: "servidores, bancos de dados ou etapas de build" },
      { value: "12", label: "serviços, cada um a um toque no WhatsApp" },
      { value: "1", label: "design system compartilhado com o Jipes.com.br" },
    ],
    context: [
      "Um despachante Detran/PR de documentação veicular em Londrina, em atividade desde 1994. O site anterior era um WordPress de 2018 numa hospedagem compartilhada cujo certificado não cobria o domínio, e por isso os visitantes viam um aviso de segurança. Ele também divulgava um e-mail que o escritório não usava.",
      "Os clientes já falavam com o escritório pelo WhatsApp, então o site novo leva cada um para lá com a mensagem certa.",
    ],
    features: [
      {
        id: "whatsapp",
        kicker: "01 / Contato",
        title: "Pedidos direto no WhatsApp",
        body: "Cada um dos 12 serviços, e todos os outros botões da página, é um link wa.me com a própria mensagem. Tocar em “Pedir pelo WhatsApp” em “Transferência de propriedade” manda ao escritório exatamente esse pedido. Não há caixa de e-mail nem backend para manter.",
        desktop: { ...e["services-desktop"], alt: "A grade de serviços do esioseccodespachante.com.br, cada card com um link “Pedir pelo WhatsApp”" },
        mobile: { ...e["home-mobile"], alt: "Esio Secco no celular" },
        path: "esioseccodespachante.com.br/#servicos",
      },
      {
        id: "request",
        kicker: "02 / Formulário de pedido",
        title: "Um formulário que abre o WhatsApp",
        body: "O formulário pede o serviço, o nome, a placa e observações, mas não envia nada a um servidor. Algumas linhas de JavaScript montam a mensagem e abrem o WhatsApp com ela. Sem JavaScript, todos os botões continuam funcionando como links comuns.",
        desktop: { ...e["request-desktop"], alt: "O formulário de pedido: serviço, nome, placa e observações, com um botão “Enviar no WhatsApp”" },
        path: "esioseccodespachante.com.br/#pedido",
      },
      {
        id: "system",
        kicker: "03 / Design system",
        title: "O mesmo design system do Jipes",
        body: "A página reaproveita o design system do Jipes.com.br (tema claro, tokens, as fontes Archivo, Big Shoulders Stencil e JetBrains Mono, e os componentes) em HTML, CSS e um pouco de JavaScript, sem framework. Os dois sites têm links um para o outro, já que o escritório cuida da documentação dos carros da loja.",
      },
      {
        id: "launch",
        kicker: "04 / Lançamento",
        title: "A saída do site antigo",
        body: "Arquivos estáticos num Cloudflare Worker, com link de preview para cada branch e varredura de segredos em todo pull request. Os endereços antigos do WordPress redirecionam para a seção correspondente da página nova, então os links que as pessoas já tinham compartilhado continuam funcionando.",
      },
    ],
    phones: [{ ...e["home-mobile"], alt: "Esio Secco no celular" }],
  },
];
