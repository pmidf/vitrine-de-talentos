import Image from "next/image";

const REDES = [
  { nome: "LinkedIn", href: "https://www.linkedin.com/company/pmi-df/" },
  { nome: "Instagram", href: "https://www.instagram.com/pmidf/" },
  { nome: "Facebook", href: "https://www.facebook.com/pmidistritofederal" },
  { nome: "YouTube", href: "https://www.youtube.com/@PMIDF-BR" },
  { nome: "WhatsApp", href: "https://wa.me/5561993514145" },
];

const CLASSE_LINK = "underline hover:text-pmi-roxo";

export default function RodapeSite() {
  return (
    <footer className="mt-12 bg-white">
      {/* Faixa tricolor do PMI-DF, igual à do hero */}
      <div aria-hidden="true" className="flex h-1.5">
        <span className="w-[35%] bg-pmi-laranja" />
        <span className="w-[38%] bg-pmi-azul" />
        <span className="flex-1 bg-pmi-roxo" />
      </div>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 text-sm text-site-roxo sm:px-6 md:grid-cols-3 lg:px-8">
        <Image src="/logo-pmidf.webp" alt="PMI Distrito Federal" width={193} height={75} />

        <address className="space-y-2 not-italic">
          <p>
            <strong>E-mail:</strong>{" "}
            <a href="mailto:contato@pmidf.org" className={CLASSE_LINK}>contato@pmidf.org</a>
          </p>
          <p>
            <strong>Telefone:</strong>{" "}
            <a href="tel:+5561993514145" className={CLASSE_LINK}>(61) 99351-4145</a>
          </p>
          <p>
            <strong>Endereço fiscal:</strong>
            <br />
            Impact Hub Brasília - SGAN 601 Edifício Íon. Lote H - Asa Norte, Brasília - DF, 70830-019
          </p>
        </address>

        <nav aria-label="Redes sociais do PMI-DF">
          <ul className="flex flex-wrap gap-x-4 gap-y-2 font-semibold">
            {REDES.map((rede) => (
              <li key={rede.nome}>
                <a
                  href={rede.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${rede.nome} do PMI-DF (abre em nova aba)`}
                  className={CLASSE_LINK}
                >
                  {rede.nome}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-[var(--cor-borda)]">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-2 px-4 py-4 text-sm text-[var(--cor-texto-secundario)] sm:px-6 lg:px-8">
          <p>© PMI DF | Project Management Institute</p>
          <a href="https://pmidf.org/aviso-de-privacidade/" className={CLASSE_LINK}>
            Aviso de privacidade
          </a>
        </div>
      </div>
    </footer>
  );
}