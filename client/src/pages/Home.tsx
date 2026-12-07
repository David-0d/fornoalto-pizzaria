import { useMemo, useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock3,
  Instagram,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Star,
  UtensilsCrossed,
  X,
} from "lucide-react";

const heroImage = "/assets/hero-pizza.webp";

const experiences = [
  {
    number: "01",
    title: "Delivery",
    text: "Do forno para a sua mesa, ainda fumegando. Escolha o sabor e deixe o resto com a gente.",
    tag: "Para pedir",
    icon: ShoppingBag,
  },
  {
    number: "02",
    title: "Salão",
    text: "Luz baixa, mesa posta e pizza saindo no ritmo certo para encontros que pedem mais tempo.",
    tag: "Para ficar",
    icon: UtensilsCrossed,
  },
  {
    number: "03",
    title: "Massa viva",
    text: "Fermentação lenta, ingredientes honestos e borda que faz silêncio no primeiro corte.",
    tag: "Para sentir",
    icon: Sparkles,
  },
];

const menu = [
  { id: 1, category: "Clássicas", name: "Margherita da casa", description: "Tomate assado, fior di latte, manjericão e azeite extra virgem.", price: 49, note: "A mais pedida" },
  { id: 2, category: "Clássicas", name: "Calabresa tostada", description: "Calabresa artesanal, cebola roxa, muçarela e melado picante.", price: 54, note: "Intensa" },
  { id: 3, category: "Autorais", name: "Quatro cantos", description: "Gorgonzola, cogumelos, taleggio, parmesão e pimenta-do-reino.", price: 62, note: "Sem pressa" },
  { id: 4, category: "Autorais", name: "Caju & presunto", description: "Presunto cru, caju tostado, stracciatella e folhas de rúcula.", price: 67, note: "Surpreendente" },
  { id: 5, category: "Vegetais", name: "Horta de verão", description: "Abobrinha, berinjela, pesto de castanhas e queijo de cabra.", price: 59, note: "Leve" },
  { id: 6, category: "Doces", name: "Doce de leite queimado", description: "Doce de leite, banana tostada, flor de sal e crocante de castanha.", price: 42, note: "Para fechar" },
];

const categories = ["Todos", "Clássicas", "Autorais", "Vegetais", "Doces"];

export default function Home() {
  const [category, setCategory] = useState("Todos");
  const [bagCount, setBagCount] = useState(0);
  const [bagOpen, setBagOpen] = useState(false);
  const [addedName, setAddedName] = useState("");

  const visibleMenu = useMemo(
    () => category === "Todos" ? menu : menu.filter((item) => item.category === category),
    [category],
  );

  function addToBag(name: string) {
    setBagCount((count) => count + 1);
    setAddedName(name);
    window.setTimeout(() => setAddedName(""), 1800);
  }

  return (
    <main className="site-shell">
      <div className="announcement"><span>FORNO ALTO · PIZZA ARTESANAL</span><span>Ter — Dom · 18h30 às 23h30</span></div>
      <header className="nav-wrap">
        <a className="wordmark" href="#inicio" aria-label="Forno Alto início"><span className="wordmark-flame">✦</span> FORNO <em>ALTO</em></a>
        <nav className="desktop-nav" aria-label="Navegação principal">
          <a href="#experiencias">A casa</a><a href="#cardapio">Cardápio</a><a href="#visite">Visite</a>
        </nav>
        <button className="bag-button" onClick={() => setBagOpen(true)} aria-label="Abrir sacola">
          <ShoppingBag size={17} /> <span>Pedido</span><b>{bagCount.toString().padStart(2, "0")}</b>
        </button>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-copy">
          <p className="eyebrow">DESDE 2018 · SÃO PAULO / BRASIL</p>
          <h1>Uma pizza com história.<br /><i>Um sabor para lembrar.</i></h1>
          <p className="hero-lede">Pizza artesanal para comer sem pressa, dividir sem pensar e lembrar no dia seguinte.</p>
          <div className="hero-actions"><a className="button button-dark" href="#cardapio">Escolher minha pizza <ArrowRight size={16} /></a><a className="text-link" href="#experiencias">Conheça a casa <ChevronDown size={15} /></a></div>
          <div className="hero-proof"><div><strong>8</strong><span>anos de forno</span></div><div><strong>48h</strong><span>de fermentação</span></div><div><strong>100%</strong><span>ingredientes reais</span></div></div>
        </div>
        <div className="hero-visual" style={{ backgroundImage: `url(${heroImage})` }}><div className="hero-stamp"><span>FERMENTAÇÃO</span><strong>NATURAL</strong><span>DESDE 2018</span></div><div className="hero-caption">Pizza que começa<br /><i>antes da fome.</i></div></div>
      </section>

      <section className="intro-section" id="experiencias">
        <div className="section-kicker"><span>O nosso jeito</span><span>01 — 03</span></div>
        <div className="intro-grid"><div><h2>Três jeitos de<br /><i>viver o forno.</i></h2></div><div className="intro-text"><p>Tem noite que pede mesa cheia. Tem noite que pede sofá. Em todas elas, a gente começa do mesmo lugar: uma massa cuidada, ingredientes escolhidos e fogo de verdade.</p><a className="arrow-link" href="#visite">Ver horários <ArrowRight size={16} /></a></div></div>
        <div className="experience-grid">{experiences.map((item) => { const Icon = item.icon; return <article className="experience-card" key={item.number}><div className="card-top"><span>{item.number}</span><Icon size={20} strokeWidth={1.5} /></div><div><p className="card-tag">{item.tag}</p><h3>{item.title}</h3><p>{item.text}</p></div><a href={item.title === "Delivery" ? "#cardapio" : "#visite"}>Descobrir <ArrowRight size={14} /></a></article>; })}</div>
      </section>

      <section className="menu-section" id="cardapio">
        <div className="menu-heading"><div><p className="eyebrow">SAINDO DO FORNO</p><h2>Escolha seu<br /><i>ritual de hoje.</i></h2></div><p>Cardápio curto, ingredientes que dizem muito e combinações para voltar sem repetir a pedida.</p></div>
        <div className="category-tabs" role="tablist">{categories.map((item) => <button key={item} className={category === item ? "active" : ""} onClick={() => setCategory(item)}>{item}</button>)}</div>
        <div className="menu-list">{visibleMenu.map((item, index) => <article className="menu-item" key={item.id}><span className="menu-index">0{index + 1}</span><div className="menu-item-main"><div className="menu-item-title"><h3>{item.name}</h3><span className="menu-note">{item.note}</span></div><p>{item.description}</p></div><strong className="menu-price">R$ {item.price}</strong><button className="add-button" onClick={() => addToBag(item.name)} aria-label={`Adicionar ${item.name}`}><Plus size={18} /></button></article>)}</div>
        {addedName && <div className="toast"><Check size={16} /> {addedName} entrou no pedido.</div>}
        <div className="menu-footer"><p>Todos os sabores levam nossa massa de fermentação natural.<br />Taxa de entrega calculada no fechamento.</p><button className="button button-red" onClick={() => setBagOpen(true)}>Ver meu pedido <ShoppingBag size={16} /></button></div>
      </section>

      <section className="manifesto-section"><div className="manifesto-image"><div className="manifesto-circle"><span>FARINHA</span><strong>+</strong><span>TEMPO</span><strong>+</strong><span>FOGO</span></div></div><div className="manifesto-copy"><p className="eyebrow">O INGREDIENTE INVISÍVEL</p><h2>O tempo também<br /><i>entra na receita.</i></h2><p>Sem atalhos. Nossa massa descansa por até 48 horas, desenvolvendo sabor, leveza e aquela borda que pede para ser rasgada com as mãos.</p><div className="manifesto-list"><span><Star size={15} /> Farinha brasileira de moinho parceiro</span><span><Star size={15} /> Tomates colhidos maduros</span><span><Star size={15} /> Queijos de pequenos produtores</span></div><a className="arrow-link" href="#visite">Conheça a cozinha <ArrowRight size={16} /></a></div></section>

      <section className="visit-section" id="visite"><div className="section-kicker"><span>Se for vir, vem com fome</span><span>FORNO ALTO</span></div><div className="visit-grid"><div><h2>Uma mesa<br /><i>te espera.</i></h2><p>Rua Harmonia, 418<br />Vila Madalena · São Paulo</p><a className="button button-dark" href="#cardapio">Reservar / pedir <ArrowRight size={16} /></a></div><div className="hours"><div><span>Salão</span><strong>Ter — Dom<br />18h30 — 23h30</strong></div><div><span>Delivery</span><strong>Ter — Dom<br />18h30 — 23h30</strong></div><div><span>Contato</span><strong>(11) 3030-4818<br />oi@fornoalto.com.br</strong></div></div></div></section>

      <footer className="footer"><div className="footer-top"><a className="wordmark wordmark-light" href="#inicio"><span className="wordmark-flame">✦</span> FORNO <em>ALTO</em></a><p>Pizza para comer<br /><i>mais devagar.</i></p><a className="social" href="#inicio"><Instagram size={17} /> @fornoalto</a></div><div className="footer-bottom"><span>© 2026 Forno Alto Pizzaria</span><span>Feito com massa, tempo e fogo.</span><a href="#inicio">Voltar ao topo ↑</a></div></footer>

      {bagOpen && <div className="bag-overlay" onClick={() => setBagOpen(false)}><aside className="bag-drawer" onClick={(event) => event.stopPropagation()}><button className="drawer-close" onClick={() => setBagOpen(false)} aria-label="Fechar pedido"><X size={20} /></button><p className="eyebrow">SEU PEDIDO</p><h2>Da cozinha<br /><i>para você.</i></h2>{bagCount === 0 ? <div className="empty-bag"><ShoppingBag size={30} /><p>Sua sacola está vazia.<br />Escolha uma pizza para começar.</p><button className="button button-red" onClick={() => { setBagOpen(false); document.getElementById("cardapio")?.scrollIntoView({ behavior: "smooth" }); }}>Ver cardápio <ArrowRight size={16} /></button></div> : <div className="bag-filled"><div className="bag-line"><span>{bagCount} × pizzas artesanais</span><strong>R$ {bagCount * 59}</strong></div><p>O pedido é uma demonstração visual. No próximo passo, conectamos ao WhatsApp ou a um checkout real.</p><button className="button button-red">Continuar pedido <ArrowRight size={16} /></button></div>}<div className="drawer-note"><Clock3 size={15} /> Entregas a partir de 30 min</div></aside></div>}
    </main>
  );
}
