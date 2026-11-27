import { lazy, Suspense } from "react";
import { Navbar } from "./components/Navbar";
import { MagneticButton } from "./components/MagneticButton";
import { GlassCard } from "./components/GlassCard";
import { Reveal } from "./components/Reveal";
import { Metrics } from "./components/Metrics";
import {
  CADASTUR,
  GROUP,
  INSTAGRAM,
  WHATSAPP,
  WHATSAPP_2027,
  WHATSAPP_FAB,
  WHATSAPP_ORCAMENTO,
} from "./lib/constants";

const HeroScene = lazy(() =>
  import("./components/HeroScene").then((m) => ({ default: m.HeroScene }))
);

const SERVICES = [
  {
    title: "Excursões",
    desc: "Viagens em grupo com roteiros organizados, conforto no deslocamento e acompanhamento em cada etapa.",
    span: "lg:col-span-2 lg:row-span-2",
    icon: "✦",
  },
  {
    title: "Bate e Volta",
    desc: "Passeios no mesmo dia para descansar sem planejamento complexo.",
    span: "lg:col-span-1",
    icon: "◐",
  },
  {
    title: "Pacotes Aéreos",
    desc: "Voo + hospedagem com ótimo custo-benefício, nacionais e internacionais.",
    span: "lg:col-span-1",
    icon: "✈",
  },
  {
    title: "Hospedagem",
    desc: "Hotéis e pousadas alinhados ao seu perfil, conforto e localização.",
    span: "lg:col-span-1",
    icon: "⌂",
  },
  {
    title: "Roteiro Personalizado",
    desc: "Montagem sob medida para o ritmo e os objetivos da sua viagem.",
    span: "lg:col-span-1",
    icon: "◎",
  },
  {
    title: "Consultoria",
    desc: "Orientação completa: documentação, seguro, bagagem e melhores opções.",
    span: "lg:col-span-2",
    icon: "◇",
  },
];

const FEEDBACK = [
  {
    src: "/feedback-angela-rodrigues.png",
    alt: "Depoimento de Ângela Rodrigues",
    name: "Ângela Rodrigues",
  },
  {
    src: "/feedback-claudia.png",
    alt: "Depoimento da Claudia",
    name: "Claudia",
  },
  {
    src: "/feedback-grupo-clientes.png",
    alt: "Mensagens de clientes no grupo",
    name: "Clientes no grupo oficial",
  },
];

export default function App() {
  const year = new Date().getFullYear();

  return (
    <div className="ambient min-h-dvh overflow-x-hidden">
      <Navbar />

      <main id="inicio" className="relative pt-28">
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-20 sm:px-6 lg:grid-cols-2 lg:gap-12">
          <div>
            <Reveal>
              <span className="mb-4 inline-flex rounded-full border border-violet-200/60 bg-white/70 px-3 py-1 text-xs font-bold tracking-[0.14em] text-cyan-700 uppercase">
                Sua próxima viagem começa aqui
              </span>
              <h1 className="max-w-[14ch] text-4xl font-extrabold tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl">
                Viajando com{" "}
                <span className="bg-gradient-to-r from-violet-700 via-fuchsia-600 to-cyan-600 bg-clip-text text-transparent">
                  Sthefanny
                </span>
              </h1>
              <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-zinc-600 sm:text-lg">
                Planejamento completo para você viajar sem preocupação: excursões, bate e volta,
                pacotes aéreos e roteiros feitos sob medida.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <MagneticButton
                  href={WHATSAPP}
                  external
                  className="bg-gradient-to-r from-violet-500 via-violet-600 to-fuchsia-600 shadow-[0_12px_40px_rgba(124,58,237,0.4)]"
                >
                  Solicitar orçamento
                </MagneticButton>
                <a
                  href="#servicos"
                  className="inline-flex items-center justify-center rounded-2xl border border-violet-200/70 bg-white/70 px-6 py-3.5 font-bold text-zinc-900 backdrop-blur-xl transition hover:bg-white active:scale-[0.97]"
                >
                  Conhecer serviços
                </a>
              </div>
              <ul className="mt-8 flex flex-wrap gap-2 text-sm text-zinc-600">
                {["Atendimento humanizado", "Condições facilitadas", "Cadastur ativo"].map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-violet-200/60 bg-white/80 px-3 py-1.5"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <Reveal delay={0.08}>
            <Suspense
              fallback={
                <div className="glass h-[340px] animate-pulse rounded-[2rem] sm:h-[420px] lg:h-[480px]" />
              }
            >
              <HeroScene />
            </Suspense>
          </Reveal>
        </section>

        <section id="servicos" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <Reveal>
            <p className="mb-2 text-xs font-bold tracking-[0.18em] text-violet-700 uppercase">
              Experiências sob medida
            </p>
            <h2 className="mb-3 text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl">
              Serviços em destaque
            </h2>
            <p className="mb-10 max-w-[65ch] text-zinc-600">
              Tudo o que você precisa para uma viagem tranquila, segura e inesquecível.
            </p>
          </Reveal>
          <div className="grid auto-rows-[minmax(140px,auto)] gap-4 md:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.05} className={s.span}>
                <GlassCard className="group h-full p-6">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-violet-200/60 bg-gradient-to-br from-violet-500/20 to-cyan-400/10 text-lg text-violet-700 transition duration-300 group-hover:scale-110">
                    {s.icon}
                  </div>
                  <h3 className="text-xl font-bold tracking-tight text-zinc-900">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">{s.desc}</p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="passeios" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <Reveal>
            <p className="mb-2 text-xs font-bold tracking-[0.18em] text-cyan-700 uppercase">Calendário</p>
            <h2 className="mb-3 text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl">Passeios</h2>
            <p className="mb-8 max-w-[65ch] text-zinc-600">
              Os roteiros anteriores já foram realizados. Em breve, novos destinos e datas de 2027
              estarão disponíveis aqui.
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <GlassCard className="mx-auto max-w-2xl p-8 text-center">
              <p className="mb-3 inline-flex rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 text-xs font-bold tracking-[0.14em] text-violet-700 uppercase">
                Em preparação
              </p>
              <h3 className="text-2xl font-extrabold tracking-tight text-zinc-900 sm:text-3xl">
                Planejamento 2027
              </h3>
              <p className="mx-auto mt-3 max-w-[52ch] text-zinc-600">
                Estamos montando o calendário de excursões, bate e volta e pacotes para 2027. As
                novidades serão publicadas nesta página assim que estiver tudo definido.
              </p>
              <p className="mt-3 text-sm text-zinc-500">
                Quer receber avisos em primeira mão? Entre no grupo oficial ou fale no WhatsApp.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <MagneticButton
                  href={GROUP}
                  external
                  className="bg-gradient-to-r from-emerald-500 to-emerald-600 shadow-[0_12px_30px_rgba(16,185,129,0.35)]"
                >
                  Entrar no grupo oficial
                </MagneticButton>
                <a
                  href={WHATSAPP_2027}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-2xl border border-violet-200/70 bg-white/70 px-6 py-3.5 font-bold text-zinc-900 backdrop-blur-xl transition hover:bg-white active:scale-[0.97]"
                >
                  Avisar-me no WhatsApp
                </a>
              </div>
            </GlassCard>
          </Reveal>
        </section>

        <section id="sobre" className="mx-auto grid max-w-6xl gap-6 px-4 py-16 sm:px-6 lg:grid-cols-2">
          <Reveal>
            <p className="mb-2 text-xs font-bold tracking-[0.18em] text-violet-700 uppercase">Quem somos</p>
            <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl">
              Sobre a agência
            </h2>
            <p className="max-w-[65ch] leading-relaxed text-zinc-600">
              A <strong className="text-zinc-800">Viajando com Sthefanny</strong> nasceu para
              transformar sonhos em memórias reais. Cada cliente recebe atendimento próximo,
              transparente e dedicado para viajar com segurança e tranquilidade.
            </p>
            <p className="mt-4 max-w-[65ch] leading-relaxed text-zinc-600">
              Da escolha do destino até o retorno para casa, você conta com uma especialista que
              entende o que realmente importa: viver experiências incríveis sem dor de cabeça.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <GlassCard className="h-full bg-gradient-to-br from-violet-600/20 via-fuchsia-600/10 to-cyan-500/10 p-7">
              <h3 className="text-xl font-bold text-zinc-900">Por que escolher a Viajando com Sthefanny?</h3>
              <ul className="mt-4 space-y-3 text-zinc-700">
                <li>Curadoria de destinos e fornecedores confiáveis</li>
                <li>Atendimento ágil pelo WhatsApp</li>
                <li>Apoio em dúvidas antes e durante a viagem</li>
                <li>Opções para diferentes perfis e bolsos</li>
              </ul>
            </GlassCard>
          </Reveal>
        </section>

        <section id="grupo" className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <Reveal>
            <GlassCard className="flex flex-col items-start justify-between gap-6 p-7 sm:flex-row sm:items-center">
              <div>
                <p className="mb-2 text-xs font-bold tracking-[0.18em] text-emerald-700 uppercase">
                  Comunidade
                </p>
                <h2 className="text-2xl font-extrabold tracking-tight text-zinc-900 sm:text-3xl">
                  Grupo oficial no WhatsApp
                </h2>
                <p className="mt-2 max-w-[52ch] text-zinc-600">
                  Receba promoções, novidades dos passeios e converse com outros viajantes.
                </p>
              </div>
              <MagneticButton
                href={GROUP}
                external
                className="bg-gradient-to-r from-emerald-500 to-emerald-600 shadow-[0_12px_30px_rgba(16,185,129,0.35)]"
              >
                Entrar no grupo oficial
              </MagneticButton>
            </GlassCard>
          </Reveal>
        </section>

        <Metrics />

        <section id="depoimentos" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <Reveal>
            <p className="mb-2 text-xs font-bold tracking-[0.18em] text-violet-700 uppercase">Confiança</p>
            <h2 className="mb-3 text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl">
              Depoimentos
            </h2>
            <p className="mb-10 max-w-[65ch] text-zinc-600">
              Feedback real de clientes — prints das conversas no WhatsApp.
            </p>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-3">
            {FEEDBACK.map((f, i) => (
              <Reveal key={f.src} delay={i * 0.06}>
                <GlassCard className="overflow-hidden p-0">
                  <img src={f.src} alt={f.alt} className="w-full bg-zinc-100" loading="lazy" />
                  <p className="border-t border-violet-200/60 px-4 py-3 text-sm font-semibold text-zinc-700">
                    {f.name}
                  </p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="contato" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <Reveal>
            <GlassCard className="relative overflow-hidden p-8 text-center sm:p-12">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(600px_circle_at_50%_-10%,rgba(124,58,237,0.35),transparent_50%),radial-gradient(500px_circle_at_80%_100%,rgba(34,211,238,0.2),transparent_45%)]"
              />
              <div className="relative z-10">
                <p className="mb-2 text-xs font-bold tracking-[0.18em] text-violet-700 uppercase">
                  Próximo passo
                </p>
                <h2 className="text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl">
                  Pronta para planejar sua próxima viagem?
                </h2>
                <p className="mx-auto mt-3 max-w-[52ch] text-zinc-700">
                  Fale agora com a Viajando com Sthefanny e receba um orçamento personalizado.
                </p>
                <div className="mt-8 flex justify-center">
                  <MagneticButton
                    href={WHATSAPP_ORCAMENTO}
                    external
                    className="bg-gradient-to-r from-emerald-400 to-emerald-600 px-8 py-4 text-lg shadow-[0_16px_40px_rgba(16,185,129,0.4)]"
                  >
                    Chamar no WhatsApp
                  </MagneticButton>
                </div>
                <p className="mt-6 text-sm text-zinc-600">
                  Instagram:{" "}
                  <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="font-bold text-zinc-900">
                    @viajando_com_sthefanny
                  </a>
                </p>
              </div>
            </GlassCard>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-violet-200/60 px-4 py-10 sm:px-6">
        <div className="mx-auto max-w-6xl space-y-6 text-sm text-zinc-500">
          <div>
            <p className="mb-2 text-xs font-bold tracking-[0.16em] text-violet-700 uppercase">
              Dados cadastrais
            </p>
            <p>
              <span className="text-zinc-700">Razão social:</span> 61.096.837 Sabarana Sthefanny Lopes
              de Araujo Galvão
            </p>
            <p>
              <span className="text-zinc-700">CNPJ:</span> 61.096.837/0001-70
            </p>
            <p>
              <span className="text-zinc-700">Cadastur:</span> Agência de Turismo · 02/06/2025 a
              02/06/2027 ·{" "}
              <a href={CADASTUR} target="_blank" rel="noopener noreferrer" className="text-violet-700">
                consultar no Ministério do Turismo
              </a>
            </p>
            <p className="mt-2">
              <a href="/comprovante-cnpj.pdf" target="_blank" rel="noopener noreferrer" className="text-violet-700">
                Comprovante de CNPJ (PDF)
              </a>
              {" · "}
              <a
                href="/certificado-cadastur.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-violet-700"
              >
                Certificado Cadastur (PDF)
              </a>
            </p>
          </div>
          <div className="flex flex-wrap justify-between gap-3 border-t border-violet-200/60 pt-6">
            <p>
              © {year} Viajando com Sthefanny. Todos os direitos reservados. Desenvolvido por David
              Galvão.
            </p>
            <p>
              Agência de viagens ·{" "}
              <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="text-violet-700">
                Instagram
              </a>
            </p>
          </div>
        </div>
      </footer>

      <a
        href={WHATSAPP_FAB}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Abrir conversa no WhatsApp"
        className="fixed right-4 bottom-4 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 text-white shadow-[0_12px_30px_rgba(37,211,102,0.45)] transition active:scale-95 sm:right-6 sm:bottom-6"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>
    </div>
  );
}
