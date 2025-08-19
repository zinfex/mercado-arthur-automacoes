"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

// 💡 Cole este arquivo em app/page.tsx (Next.js App Router)
// Requer Tailwind CSS e framer-motion (npm i framer-motion)

// Tipagem de produto
type Product = {
  id: string;
  title: string;
  description: string;
  division: "automacoes" | "servicos" | "outros"; // Divisão principal
  category: string; // Subcategoria (ex: "WhatsApp", "Vendas", "Infra", "Marketing")
  type: "automacao" | "servico" | "pacote";
  price: number;
  tags?: string[];
  slug: string;
  featured?: boolean;
};

const PRODUCTS: Product[] = [
  {
    id: "1",
    title: "Páginas de site para captura de leads",
    description:
      "Landingpage moderna para capturar dados. Salva dados no CRM ou Banco de dados.",
    division: "servicos",
    category: "Infra",
    type: "servico",
    price: 750,
    tags: ["landingpage", "crm", "captura de leads"],
    slug: "paginas-site-captura-leads",
  },
  {
    id: "2",
    title: "Site moderno para empresas",
    description:
      "Site com animações e interações com usuário. Integrado com Banco de dados, CRM ou sistema da empresa.",
    division: "servicos",
    category: "Marketing",
    type: "pacote",
    price: 1600,
    tags: ["nextjs", "seo", "crm"],
    slug: "site-moderno-empresas",
    featured: true,
  },
  {
    id: "3",
    title: "Painel de Métricas Personalizado",
    description:
      "Dashboard com gráficos, insights e relatórios visuais. Identifique dias com mais conversão, leads ativos/inativos e muito mais.",
    division: "servicos",
    category: "Vendas",
    type: "servico",
    price: 750,
    tags: ["dashboard", "relatórios", "analytics"],
    slug: "painel-metricas-personalizado",
  },
  {
    id: "4",
    title: "Automação de captura de Leads",
    description:
      "Busca informações de possíveis clientes por perto e salva na planilha todos os leads.",
    division: "automacoes",
    category: "Vendas",
    type: "automacao",
    price: 500,
    tags: ["automação", "leads"],
    slug: "automacao-captura-leads",
  },
  {
    id: "5",
    title: "Chatbots de Atendimento",
    description:
      "Atendimento automático e humanizado por Inteligência Artificial. Capta e envia dados para o CRM ou Banco de dados.",
    division: "automacoes",
    category: "WhatsApp",
    type: "automacao",
    price: 600,
    tags: ["chatbot", "atendimento", "ia"],
    slug: "chatbots-atendimento",
  },
  {
    id: "6",
    title: "Disparo de E-mail Marketing e Mensagens Whatsapp",
    description:
      "Conteúdo criado por IA adaptado à dor de cada lead ou envio de conteúdo predefinido. Notificação imediata quando um lead interage com mensagem.",
    division: "servicos",
    category: "Marketing",
    type: "servico",
    price: 400,
    tags: ["email", "whatsapp", "automação"],
    slug: "disparo-email-whatsapp",
  },
  {
    id: "7",
    title: "Chatbots para controle de Finanças",
    description:
      "Agente de IA para cadastro de dados e atendimento. Capta e envia dados para banco de dados. Relatório mensal gerado por IA.",
    division: "automacoes",
    category: "Infra",
    type: "automacao",
    price: 600,
    tags: ["chatbot", "finanças", "relatórios"],
    slug: "chatbots-controle-financas",
  },
  {
    id: "8",
    title: "Automação integrada com carrinho de vendas",
    description:
      "Aviso de abandono de carrinho, aviso de novo cliente, salva na lista de disparos de mensagens e outras implementações.",
    division: "automacoes",
    category: "Vendas",
    type: "automacao",
    price: 500,
    tags: ["carrinho", "automação", "mensagens"],
    slug: "automacao-carrinho-vendas",
  },
  {
    id: "9",
    title: "Automação para esquentar e maturar números",
    description:
      "Esquenta chips novos para evitar banimento do WhatsApp e prepara números para disparos automáticos.",
    division: "automacoes",
    category: "WhatsApp",
    type: "automacao",
    price: 300,
    tags: ["whatsapp", "segurança", "disparo"],
    slug: "automacao-esquentar-numeros",
  },
];


const DIVISIONS: { key: Product["division"]; label: string; description: string }[] = [
  { key: "automacoes", label: "Automações", description: "Workflows, bots e integrações." },
  { key: "servicos", label: "Serviços", description: "Implantações e setups sob demanda." },
  { key: "outros", label: "Outros", description: "Packs e soluções complementares." },
];

const ALL_SUBCATEGORIES = [
  "Todos",
  ...Array.from(new Set(PRODUCTS.map((p) => p.category))).sort(),
];

function priceBRL(v: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
  }).format(v);
}

const spring = { type: "spring", stiffness: 120, damping: 18, mass: 0.7 } as const;

export default function Home() {
  const [subcategory, setSubcategory] = useState<string>("Todos");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<"popular" | "asc" | "desc">("popular");
  const [type, setType] = useState<"todos" | "automacao" | "servico" | "pacote">(
    "todos"
  );

  const filterItems = (items: Product[]) => {
    let list = items.slice();

    if (subcategory !== "Todos") list = list.filter((p) => p.category === subcategory);
    if (type !== "todos") list = list.filter((p) => p.type === type);

    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags?.some((t) => t.toLowerCase().includes(q))
      );
    }

    if (sort === "asc") list.sort((a, b) => a.price - b.price);
    if (sort === "desc") list.sort((a, b) => b.price - a.price);
    if (sort === "popular") list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));

    return list;
  };

  return (
    <main className="min-h-screen  text-neutral-100 relative overflow-clip  ">
      {/* Aurora animada de fundo */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -z-10 inset-0 opacity-30"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.35 }}
        transition={{ duration: 1.2 }}
      >
        <motion.div
          className="absolute w-[60vmax] h-[60vmax] -top-24 -left-20 rounded-full bg-gradient-to-br from-purple-700/50 to-fuchsia-600/40 blur-3xl"
          animate={{ x: [0, 30, -10, 0], y: [0, 20, -10, 0], rotate: [0, 8, -6, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute w-[50vmax] h-[50vmax] -bottom-36 right-0 rounded-full bg-gradient-to-tr from-indigo-700/40 to-purple-600/40 blur-3xl"
          animate={{ x: [0, -25, 15, 0], y: [0, -15, 10, 0], rotate: [0, -6, 5, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      {/* Topbar */}
      <motion.header
        className="sticky top-0 z-30 backdrop-blur supports-[backdrop-filter]:bg-black/30 bg-black/30 border-b border-white/10"
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={spring}
      >
        <div className="mx-auto max-w-7xl px-4 py-4 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <motion.div
              className="h-9 w-9 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-500"
              whileHover={{ rotate: 10, scale: 1.05 }}
              transition={spring}
            />
            <div className="font-semibold tracking-tight text-lg">
              <span className="text-white">Arthur </span>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-fuchsia-400">Rocha</span>
            </div>
          </div>

          {/* Busca */}
          <div className="flex-1 md:max-w-xl">
            <label className="relative block">
              <span className="sr-only">Buscar</span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar automações, serviços, pacotes…"
                className="w-full rounded-2xl bg-white/5 border border-white/10 px-4 py-2.5 pr-10 placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <svg
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-white/50"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M13.5 13.5L17 17"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </label>
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2 text-sm">
            <label className="text-white/60">Ordenar:</label>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as any)}
              className="rounded-xl bg-white/5 border border-white/10 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="popular">Mais populares</option>
              <option value="asc">Preço: menor → maior</option>
              <option value="desc">Preço: maior → menor</option>
            </select>
          </div>
        </div>

        {/* Subcategorias + Tipos */}
        <nav className="border-t border-white/10">
          <div className="mx-auto max-w-7xl px-4 py-3 flex gap-2 overflow-auto">
            {ALL_SUBCATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setSubcategory(c)}
                className={
                  "shrink-0 rounded-full px-4 py-2 text-sm transition border " +
                  (subcategory === c
                    ? "bg-purple-600 border-purple-500 text-white shadow shadow-purple-900/20"
                    : "bg-white/5 border-white/10 text-white/80 hover:bg-white/10")
                }
              >
                {c}
              </button>
            ))}

            <div className="ml-auto flex gap-2">
              {([
                { v: "todos", label: "Todos os tipos" },
                { v: "automacao", label: "Automações" },
                { v: "servico", label: "Serviços" },
                { v: "pacote", label: "Pacotes" },
              ] as const).map((opt) => (
                <button
                  key={opt.v}
                  onClick={() => setType(opt.v)}
                  className={
                    "shrink-0 rounded-full px-4 py-2 text-sm transition border " +
                    (type === opt.v
                      ? "bg-fuchsia-600 border-fuchsia-500 text-white shadow shadow-fuchsia-900/20"
                      : "bg-white/5 border-white/10 text-white/80 hover:bg-white/10")
                  }
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </nav>
      </motion.header>

      {/* Hero */}
      <section className="relative">
        <div className="mx-auto max-w-7xl px-4 py-12">
          <motion.h1
            className="text-3xl md:text-4xl font-bold tracking-tight"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={spring}
          >
            <span className="text-white">Adquira suas </span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-fuchsia-400 to-purple-300">
              Automações e Serviços
            </span>
            <span> aqui!</span>
          </motion.h1>
          <motion.p
            className="mt-2 text-white/70 max-w-2xl"
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...spring, delay: 0.05 }}
          >
            Um dos melhores mercados de tecnologia do Brasil!, 
            Escolha já a sua tecnologia!
          </motion.p>
        </div>
      </section>

      {/* Seções por divisão */}
      <div className="mx-auto max-w-7xl px-4 pb-24 space-y-16">
        {DIVISIONS.map((div) => {
          const items = filterItems(PRODUCTS.filter((p) => p.division === div.key));
          if (items.length === 0) return null;
          return (
            <motion.section key={div.key} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={spring}>
              {/* Cabeçalho da seção */}
              <div className="mb-6 flex items-end justify-between">
                <div>
                  <h2 className="text-xl md:text-2xl font-semibold">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-300 to-fuchsia-300">
                      {div.label}
                    </span>
                  </h2>
                  <p className="text-white/60 text-sm">{div.description}</p>
                </div>
                <Link
                  href={`/#${div.key}`}
                  className="text-sm text-white/70 hover:text-white/90 underline/20 hover:underline"
                >
                  ver tudo
                </Link>
              </div>

              {/* Grid */}
              <motion.ul
                layout
                className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                initial="hidden"
                animate="show"
                variants={{
                  hidden: {},
                  show: {
                    transition: { staggerChildren: 0.05 },
                  },
                }}
              >
                <AnimatePresence>
                  {items.map((p) => (
                    <motion.li key={p.id} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} transition={spring}>
                      {/* <Link href={`/produto/${p.slug}`} > */}<Link target="_blank" href={`https://api.whatsapp.com/send?phone=5585992429292&text=Ol%C3%A1%2C%20preciso%20de%20uma%20automa%C3%A7%C3%A3o%20para%20meu%20neg%C3%B3cio.`} >
                      <article className="group relative h-full rounded-2xl border border-white/10 bg-black/50 transition overflow-hidden hover:-translate-y-4 border-2 hover:border-purple-700 border-solid hover:shadow-[0_0_20px_rgba(168,85,247,0.6)]">
                        {/* Glow dinâmico */}
                        <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-300">
                          <div className="absolute -inset-1 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-700/20 via-transparent to-transparent blur-2xl" />
                        </div>

                        <div className="p-5 flex flex-col h-full justify-between">
                          <div className="mb-3 flex items-center gap-2">
                            {p.featured && (
                              <span className="rounded-full bg-gradient-to-r from-purple-600 to-fuchsia-600 px-2.5 py-1 text-[11px] font-medium shadow shadow-purple-900">
                                Destaque
                              </span>
                            )}
                            <span className="rounded-full border border-white/15 bg-black/20 px-2.5 py-1 text-[11px] text-white/80">
                              {p.category}
                            </span>
                            <span className="rounded-full border border-white/15 bg-black/20 px-2.5 py-1 text-[11px] text-white/80">
                              {p.type === "automacao" ? "Automação" : p.type === "servico" ? "Serviço" : "Pacote"}
                            </span>
                          </div>

                          <h3 className="text-base font-semibold leading-tight text-white group-hover:text-white">
                            {p.title}
                          </h3>
                          <p className="mt-2 text-sm text-white/70 line-clamp-3">{p.description}</p>

                          {p.tags && p.tags.length > 0 && (
                            <div className="mt-3 flex flex-wrap gap-1.5">
                              {p.tags.map((t) => (
                                <span
                                  key={t}
                                  className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[11px] text-white/70"
                                >
                                  {t}
                                </span>
                              ))}
                            </div>
                          )}

                          <div className="mt-5 flex justify-between flex-col gap-2">
                            <motion.div layout>
                              <div className="text-xs text-white/60">a partir de</div>
                              <div className="text-lg font-semibold">{priceBRL(p.price)}</div>
                            </motion.div>

                            <div className="flex gap-2 ">
                              <div className="rounded-md bg-gradient-to-r from-purple-600 to-fuchsia-600 px-3 py-2 text-sm font-medium text-white shadow-lg shadow-purple-900/20 focus:outline-none focus:ring-2 focus:ring-purple-500 w-100 text-center">
                                Comprar agora
                              </div>
                            </div>
                          </div>
                        </div>
                      </article>
                      </Link>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </motion.ul>
            </motion.section>
          );
        })}
      </div>

      {/* Rodapé */}
      <footer className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-10 text-sm text-white/60 flex flex-col md:flex-row items-center justify-between gap-3">
          <p>© {new Date().getFullYear()} Arthur Rocha. Todos os direitos reservados.</p>
          <p>
            Feito com <span className="text-fuchsia-400">♥</span> por Arthur Rocha.
          </p>
        </div>
      </footer>
    </main>
  );
}
