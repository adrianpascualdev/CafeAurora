import { ReservationForm } from "./components/ReservationForm";

// Edita estos arrays para actualizar el menú y los horarios sin tocar el diseño.
const menuCategories = [
  {
    category: "Cafés",
    items: [
      {
        name: "Espresso Aurora",
        description: "Café de especialidad con notas de cacao, avellana y caramelo.",
        price: "2,40 EUR",
      },
      {
        name: "Latte de vainilla tostada",
        description: "Leche cremosa, espresso doble y sirope artesanal de vainilla.",
        price: "4,10 EUR",
      },
      {
        name: "Cold brew citrico",
        description: "Infusión lenta de 18 horas con piel de naranja y hielo grande.",
        price: "4,50 EUR",
      },
    ],
  },
  {
    category: "Desayunos",
    items: [
      {
        name: "Tostada de masa madre",
        description: "Tomate rallado, aceite de oliva virgen extra y sal marina.",
        price: "5,20 EUR",
      },
      {
        name: "Bowl de yogur y granola",
        description: "Yogur natural, granola casera, fruta fresca y miel local.",
        price: "6,80 EUR",
      },
      {
        name: "Croissant mixto",
        description: "Croissant de mantequilla con jamón cocido y queso fundido.",
        price: "5,90 EUR",
      },
    ],
  },
  {
    category: "Comidas",
    items: [
      {
        name: "Sandwich Aurora",
        description: "Pollo asado, aguacate, brotes verdes y mayonesa de lima.",
        price: "10,90 EUR",
      },
      {
        name: "Ensalada tibia de temporada",
        description: "Verduras asadas, quinoa, queso de cabra y vinagreta de mostaza.",
        price: "11,50 EUR",
      },
      {
        name: "Crema del día",
        description: "Receta casera servida con semillas tostadas y pan crujiente.",
        price: "7,90 EUR",
      },
    ],
  },
  {
    category: "Postres",
    items: [
      {
        name: "Tarta de queso tostada",
        description: "Interior cremoso, base de galleta y compota de frutos rojos.",
        price: "5,80 EUR",
      },
      {
        name: "Brownie de chocolate negro",
        description: "Chocolate 70%, nueces y una pizca de sal ahumada.",
        price: "4,90 EUR",
      },
      {
        name: "Bizcocho de limón",
        description: "Bizcocho esponjoso con glaseado ligero y ralladura fresca.",
        price: "4,40 EUR",
      },
    ],
  },
];

const openingHours = [
  { day: "Lunes a viernes", hours: "08:00 - 20:30", closed: false },
  { day: "Sábado", hours: "09:00 - 21:00", closed: false },
  { day: "Domingo", hours: "Cerrado", closed: true },
];

const navLinks = [
  { href: "#sobre-nosotros", label: "Nosotros" },
  { href: "#menu", label: "Menú" },
  { href: "#horarios", label: "Horarios" },
  { href: "#ubicacion", label: "Ubicación" },
  { href: "#reservas", label: "Reservas" },
  { href: "#contacto", label: "Contacto" },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#fbf6ed] text-[#2b1b13]">
      <header className="sticky top-0 z-50 border-b border-[#ead8bd]/80 bg-[#fbf6ed]/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#inicio" className="text-lg font-semibold tracking-[0.16em] text-[#5f321d]">
            CAFÉ AURORA
          </a>
          <div className="hidden items-center gap-7 text-sm font-medium text-[#6f5546] md:flex">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="transition hover:text-[#b15f2b]">
                {link.label}
              </a>
            ))}
          </div>
          <a
            href="#reservas"
            className="rounded-full bg-[#2b1b13] px-4 py-2 text-sm font-semibold text-[#fff7eb] shadow-sm transition hover:bg-[#7a3f20]"
          >
            Reservar
          </a>
        </nav>
      </header>

      <section id="inicio" className="relative min-h-[88vh]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(43,27,19,0.86) 0%, rgba(43,27,19,0.56) 46%, rgba(43,27,19,0.16) 100%), url('https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1800&q=85')",
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto flex min-h-[88vh] max-w-7xl items-center px-5 py-20 lg:px-8">
          <div className="max-w-2xl pt-10 text-[#fff8ec]">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.26em] text-[#f1c98f]">
              Café de especialidad y cocina de temporada
            </p>
            <h1 className="text-5xl font-semibold leading-tight sm:text-6xl lg:text-7xl">
              Café Aurora
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[#f8ead3] sm:text-xl">
              Un refugio cálido para empezar la mañana, compartir sobremesas y disfrutar café
              artesanal con sabor a barrio.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#menu"
                className="rounded-full bg-[#d8a25e] px-7 py-3 text-center font-semibold text-[#2b1b13] shadow-lg shadow-black/20 transition hover:bg-[#f0bd78]"
              >
                Ver menú
              </a>
              <a
                href="#reservas"
                className="rounded-full border border-[#f6dcc0] px-7 py-3 text-center font-semibold text-[#fff8ec] transition hover:bg-[#fff8ec] hover:text-[#2b1b13]"
              >
                Reservar mesa
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="sobre-nosotros" className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:px-8">
        <div className="min-w-0 overflow-hidden rounded-[2rem] shadow-2xl shadow-[#8a5b36]/20">
          <img
            src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=85"
            alt="Interior acogedor de una cafeteria moderna"
            className="h-full min-h-[360px] w-full object-cover"
          />
        </div>
        <div className="min-w-0 flex flex-col justify-center">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#b15f2b]">Sobre nosotros</p>
          <h2 className="mt-4 text-4xl font-semibold text-[#2b1b13] sm:text-5xl">
            Artesanía, calma y producto bien elegido.
          </h2>
          <p className="mt-6 text-lg leading-8 text-[#6f5546]">
            Café Aurora nace como una cafetería de barrio con alma contemporánea: pan de masa madre,
            café de origen, recetas sencillas y un espacio cuidado para trabajar, conversar o bajar
            el ritmo. Cada detalle busca combinar lo acogedor con una experiencia moderna y limpia.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {["Café de origen", "Cocina casera", "Ambiente tranquilo"].map((value) => (
              <div key={value} className="rounded-2xl border border-[#ead8bd] bg-[#fffaf2] p-5 shadow-sm">
                <p className="font-semibold text-[#5f321d]">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="menu" className="bg-[#2b1b13] py-24 text-[#fff8ec]">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#d8a25e]">Menú</p>
            <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">Sabores para cualquier hora.</h2>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-4">
            {menuCategories.map((category) => (
              <article key={category.category} className="rounded-[1.5rem] bg-[#fff8ec] p-5 text-[#2b1b13] shadow-xl shadow-black/20">
                <h3 className="mb-5 text-2xl font-semibold text-[#7a3f20]">{category.category}</h3>
                <div className="space-y-4">
                  {category.items.map((item) => (
                    <div key={item.name} className="rounded-2xl border border-[#ead8bd] bg-white/70 p-4">
                      <div className="flex items-start justify-between gap-4">
                        <h4 className="font-semibold">{item.name}</h4>
                        <span className="shrink-0 font-semibold text-[#b15f2b]">{item.price}</span>
                      </div>
                      <p className="mt-2 text-sm leading-6 text-[#6f5546]">{item.description}</p>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="horarios" className="mx-auto grid max-w-7xl gap-10 px-5 py-24 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:px-8">
        <div className="min-w-0">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#b15f2b]">Horarios</p>
          <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">Abiertos para tu pausa favorita.</h2>
          <p className="mt-5 text-lg leading-8 text-[#6f5546]">
            Consulta nuestros tramos principales antes de venir. Los domingos descansamos para
            preparar la semana con calma.
          </p>
        </div>
        <div className="grid min-w-0 gap-4">
          {openingHours.map((slot) => (
            <div key={slot.day} className="flex flex-col justify-between gap-3 rounded-2xl border border-[#ead8bd] bg-[#fffaf2] p-6 shadow-sm sm:flex-row sm:items-center">
              <span className="text-xl font-semibold text-[#5f321d]">{slot.day}</span>
              <span className={`rounded-full px-4 py-2 text-sm font-semibold ${slot.closed ? "bg-[#f2d6cf] text-[#8f2f1d]" : "bg-[#ead8bd] text-[#5f321d]"}`}>
                {slot.hours}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section id="ubicacion" className="bg-[#efe1cb] py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:px-8">
          <div className="min-w-0 flex flex-col justify-center">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#b15f2b]">Ubicación</p>
            <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">En el corazon del barrio.</h2>
            <p className="mt-5 text-lg leading-8 text-[#6f5546]">
              Calle de la Aurora 18, 28013 Madrid. A dos minutos de la plaza y cerca del transporte
              público.
            </p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Calle%20de%20la%20Aurora%2018%20Madrid"
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex w-fit rounded-full bg-[#2b1b13] px-6 py-3 font-semibold text-[#fff8ec] transition hover:bg-[#7a3f20]"
            >
              Cómo llegar
            </a>
          </div>
          <div className="min-w-0 overflow-hidden rounded-[2rem] border border-[#d5bd9c] bg-[#fff8ec] shadow-xl shadow-[#8a5b36]/20">
            <iframe
              title="Mapa de Cafe Aurora"
              src="https://www.google.com/maps?q=Calle%20de%20la%20Aurora%2018%20Madrid&output=embed"
              className="h-[420px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <section id="reservas" className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:px-8">
        <div className="min-w-0">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#b15f2b]">Reservas</p>
          <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">Guarda tu mesa.</h2>
          <p className="mt-5 text-lg leading-8 text-[#6f5546]">
            El formulario simula el envío y muestra confirmación al instante, listo para conectarse a
            un backend o servicio de formularios cuando el proyecto lo necesite.
          </p>
        </div>
        <ReservationForm />
      </section>

      <section id="contacto" className="bg-[#fffaf2] py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 md:grid-cols-3 lg:px-8">
          <ContactCard label="Teléfono" value="+34 910 248 673" />
          <ContactCard label="Email" value="hola@cafeaurora.es" />
          <ContactCard label="Instagram" value="@cafeaurora.madrid" />
        </div>
      </section>

      <footer className="bg-[#2b1b13] px-5 py-10 text-[#fff8ec] lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xl font-semibold">Café Aurora</p>
            <p className="mt-2 text-sm text-[#d8c1a1]">Café, cocina sencilla y mesas con calma.</p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-[#f6dcc0]">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="hover:text-white">
                {link.label}
              </a>
            ))}
          </div>
          <p className="text-sm text-[#d8c1a1]">Copyright 2026 Café Aurora. Todos los derechos reservados.</p>
        </div>
      </footer>
    </main>
  );
}

function ContactCard({ label, value }: { label: string; value: string }) {
  return (
    <article className="rounded-2xl border border-[#ead8bd] bg-white p-6 shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#b15f2b]">{label}</p>
      <p className="mt-3 text-xl font-semibold text-[#2b1b13]">{value}</p>
    </article>
  );
}
