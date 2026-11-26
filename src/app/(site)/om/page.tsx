import Link from "next/link";

export default function OmPage() {
	return (
		<main>
			<HeroSection />
			<DirectionSection />
			<TodaySection />
			<DevelopmentSection />
			<TestProgramSection />
			<TeamSection />
			<ContactSection />
		</main>
	);
}

function HeroSection() {
	return (
		<section className="section-dark mx-[7vw] px-6 py-20 sm:py-24">
			<div className="mx-auto max-w-(--max-w) text-center">
				<h1 className="text-4xl font-bold text-white sm:text-5xl">
					Om Tablaid – for en enklere og mer selvstendig helsehverdag
				</h1>
				<p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-(--text-secondary)">
					I Tablaid ønsker vi å gjøre det enklere for mennesker å ta en aktiv
					rolle i egen helse. Informasjon om medisiner, støtte fra andre og
					relevante aktiviteter kan være fordelt på flere steder. Vi utvikler
					digitale verktøy som samler disse mulighetene, med den enkeltes behov
					og selvbestemmelse som utgangspunkt.
				</p>
			</div>
		</section>
	);
}

function DirectionSection() {
	return (
		<section className="mx-[7vw] py-16 section-lighter">
			<div className="mx-auto max-w-(--max-w) px-6">
				<h2 className="text-3xl font-semibold text-white">Vår visjon</h2>
				<p className="mt-4 max-w-3xl text-(--text-secondary)">
					Vi ønsker en fremtid der det er enklere for mennesker å ta vare på
					egen helse, opprettholde selvstendighet og oppleve mestring gjennom
					ulike faser av livet. Forebygging, aktivitet og kunnskap er viktige
					deler av dette arbeidet.
				</p>
				<p className="mt-3 max-w-3xl font-semibold text-emerald-300">
					Teknologien skal støtte mennesket – ikke omvendt.
				</p>
			</div>
		</section>
	);
}

function TodaySection() {
	return (
		<section className="mx-[7vw] py-16 section-dark">
			<div className="mx-auto max-w-(--max-w) px-6">
				<h2 className="text-3xl font-semibold text-white">Tablaid i dag</h2>
				<div className="mt-8 grid gap-6 lg:grid-cols-3">
					<article className="card">
						<h3 className="text-lg font-semibold text-emerald-300">Medisinskapet</h3>
						<p className="mt-3 text-(--text-secondary)">
							Medisinskapet gir oversikt over medisiner og rutiner, med SmartTag
							som en praktisk snarvei til inntaksregistrering.
						</p>
						<Link href="/medisinskapet" className="mt-5 inline-block text-emerald-300 hover:text-emerald-200">
							Les om Medisinskapet →
						</Link>
					</article>
					<article className="card">
						<h3 className="text-lg font-semibold text-emerald-300">Profildeling</h3>
						<p className="mt-3 text-(--text-secondary)">
							Profildeling gjør det mulig å involvere mennesker du stoler på.
						</p>
						<Link href="/for-deg#deling" className="mt-5 inline-block text-emerald-300 hover:text-emerald-200">
							Les om profildeling →
						</Link>
					</article>
					<article className="card">
						<h3 className="text-lg font-semibold text-emerald-300">Lavterskeltilbud</h3>
						<p className="mt-3 text-(--text-secondary)">
							Lavterskeltilbud gir en inngang til aktiviteter, kurs og møteplasser.
						</p>
						<Link href="/lavterskeltilbud" className="mt-5 inline-block text-emerald-300 hover:text-emerald-200">
							Utforsk lavterskeltilbud →
						</Link>
					</article>
				</div>
			</div>
		</section>
	);
}

function DevelopmentSection() {
	return (
		<section className="mx-[7vw] py-16 section-lighter">
			<div className="mx-auto max-w-(--max-w) px-6">
				<h2 className="text-3xl font-semibold text-white">
					Et produkt i videreutvikling
				</h2>
				<p className="mt-4 max-w-3xl text-(--text-secondary)">
					Vi arbeider med å forbedre eksisterende funksjoner. Appen inneholder
					allerede en funksjon for egenrapportering av funksjonsnivå. Fremover
					ønsker vi å gi brukerne flere enkle verktøy for å følge med på egen
					helse og funksjon over tid. Brukernes erfaringer og behov er viktige
					i dette arbeidet.
				</p>
			</div>
		</section>
	);
}

function TestProgramSection() {
	return (
		<section id="test-tablaid" className="mx-[7vw] scroll-mt-24 py-20 section-dark">
			<div className="mx-auto max-w-(--max-w) px-6">
				<h2 className="text-3xl font-semibold text-white">Bli med og test Tablaid</h2>
				<p className="mt-4 max-w-3xl text-(--text-secondary)">
					Vil du bidra til å utvikle Tablaid? Du kan prøve Tablaid i testmiljøet
					og dele erfaringer med hvordan appen fungerer for deg.
				</p>
				<p className="mt-4 text-(--text-secondary)">
					Vi ønsker blant annet tilbakemeldinger på:
				</p>
				<ul className="mt-3 list-inside list-disc space-y-2 text-(--text-secondary)">
					<li>Hvordan du opplever brukervennligheten.</li>
					<li>Hvordan funksjonene fungerer i hverdagen.</li>
					<li>Feil eller problemer du oppdager.</li>
					<li>Forslag til forbedringer og nye funksjoner.</li>
				</ul>
				<p className="mt-4 max-w-3xl text-(--text-secondary)">
					Du trenger ikke ha teknisk erfaring for å bidra. Dine opplevelser som
					bruker er verdifulle for oss.
				</p>

				<h3 className="mt-10 text-2xl font-semibold text-white">
					Slik kommer du i gang som tester
				</h3>
				<p className="mt-4 max-w-3xl text-(--text-secondary)">
					Informasjon om hvordan du installerer testversjonen kommer for hver
					plattform.
				</p>
				<div className="mt-6 grid gap-6 sm:grid-cols-2">
					<article className="card">
						<h4 className="text-lg font-semibold text-emerald-300">Android</h4>
						<p className="mt-3 text-(--text-secondary)">
							Lenke, QR-kode og installasjonsinformasjon kommer.
						</p>
					</article>
					<article className="card">
						<h4 className="text-lg font-semibold text-emerald-300">iPhone / iOS</h4>
						<p className="mt-3 text-(--text-secondary)">
							Lenke, QR-kode og installasjonsinformasjon kommer.
						</p>
					</article>
				</div>

				<h3 className="mt-10 text-2xl font-semibold text-white">
					Viktig informasjon om testmiljøet
				</h3>
				<p className="mt-4 max-w-3xl text-(--text-secondary)">
					Testversjonen brukes til utprøving og videreutvikling av Tablaid.
					Funksjoner kan bli endret, og opplysninger som registreres i
					testmiljøet, kan bli slettet eller tilbakestilt som en del av
					utviklingsarbeidet.
				</p>
				<p className="mt-3 max-w-3xl text-(--text-secondary)">
					Ikke bruk testversjonen som din eneste oversikt over viktige
					medisinopplysninger eller som eneste støtte for nødvendige
					medisinrutiner.
				</p>

				<h3 className="mt-10 text-2xl font-semibold text-white">
					Del erfaringene dine med oss
				</h3>
				<p className="mt-4 max-w-3xl text-(--text-secondary)">
					I Tablaid kan du gi tilbakemeldinger direkte gjennom appen. Har du
					oppdaget en feil, opplevd noe som fungerer spesielt godt, eller har du
					en idé til hvordan Tablaid kan bli bedre? Vi ønsker å høre fra deg.
				</p>
				<p className="mt-3 max-w-3xl text-(--text-secondary)">
					Tilbakemeldingene dine kan bidra til å forbedre eksisterende
					funksjoner og gi oss bedre forståelse av hva brukerne trenger. Takk
					for at du bidrar.
				</p>
			</div>
		</section>
	);
}

function TeamSection() {
	return (
		<section id="team" className="mx-[7vw] py-16 section-lighter">
			<div className="mx-auto max-w-(--max-w) px-6">
				<h2 className="text-3xl font-semibold text-white">Team og styre</h2>
				<p className="mt-4 max-w-3xl text-sm text-slate-400">
					Teamprofiler fylles inn når oppdatert selskapsinformasjon foreligger.
				</p>
				<Link href="/team" className="button-secondary mt-6 inline-flex">
					Se team og styre
				</Link>
			</div>
		</section>
	);
}

function ContactSection() {
	return (
		<section id="kontakt" className="px-6 py-20 section-soft">
			<div className="mx-auto max-w-(--max-w) text-center">
				<h2 className="text-3xl font-semibold text-white">
					Samarbeid og henvendelser
				</h2>
				<div className="flex flex-col justify-center gap-3 mt-7 sm:flex-row">
					<Link href="/kontakt" className="button-primary">
						Kontakt oss
					</Link>
					<Link href="/investor" className="button-secondary">
						For investorer
					</Link>
				</div>
			</div>
		</section>
	);
}
