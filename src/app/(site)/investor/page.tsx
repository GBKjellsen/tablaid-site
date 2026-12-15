import Link from "next/link";

const functions = [
	{
		title: "Medisinskapet",
		text: "En samlet medisinoversikt med påminnelser, registrering av medisininntak, beholdningsoversikt og historikk. Tablaid SmartTag benytter NFC-teknologi for å forenkle registreringen av medisininntak.",
	},
	{
		title: "Funksjonskartlegging",
		text: "Et egenkartleggingsverktøy som gir brukeren en indikasjon på eget funksjonsnivå og mulighet til å bli mer bevisst på endringer over tid.",
	},
	{
		title: "Profildeling",
		text: "Frivillig og brukerstyrt deling av utvalgte opplysninger med pårørende eller andre tillitspersoner.",
	},
	{
		title: "Lavterskeltilbud",
		text: "Persontilpasset formidling av helsefremmende tilbud basert på registrerte medisiners bruksområder, brukerens egne tilpasninger og geografisk relevans.",
	},
];

export default function InvestorPage() {
	return (
		<main>
			<HeroSection />
			<ChallengeSection />
			<SolutionSection />
			<DistinctionSection />
			<StatusSection />
			<MarketSection />
			<BusinessModelSection />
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
					Invester i brukernær helseteknologi
				</h1>
				<p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-(--text-secondary)">
					Tablaid er et norsk helseteknologiselskap som utvikler digitale
					løsninger med utgangspunkt i reelle behov innen helse og omsorg. Vårt
					første produkt, Tablaid-appen, kombinerer legemiddelhåndtering,
					funksjonskartlegging, pårørendestøtte og persontilpasset formidling av
					helsefremmende tilbud. Teknologien og kompetansen vi har utviklet,
					danner også grunnlag for nye anvendelsesområder innen helse- og
					omsorgssektoren.
				</p>
				<p className="mx-auto mt-4 max-w-3xl text-(--text-secondary)">
					Vi ønsker dialog med investorer og strategiske samarbeidspartnere som
					kan bidra til selskapets videre utvikling og kommersialisering.
				</p>
				<Link href="/kontakt" className="button-primary mt-8 inline-flex">
					Ta kontakt om investering og samarbeid
				</Link>
			</div>
		</section>
	);
}

function ChallengeSection() {
	return (
		<section className="mx-[7vw] py-16 section-lighter">
			<div className="mx-auto max-w-(--max-w) px-6">
				<h2 className="text-3xl font-semibold text-white">
					Utfordringen vi ønsker å løse
				</h2>
				<p className="mt-4 max-w-3xl text-(--text-secondary)">
					Det kan være krevende å etablere og opprettholde gode medisinrutiner.
					Gradvis funksjonsnedsettelse kan være vanskelig å legge merke til,
					pårørende kan mangle innsikt i hvordan deres nærmeste mestrer
					hverdagen, og mange helsefremmende tilbud når ikke frem til mennesker
					som kan ha nytte av dem.
				</p>
				<p className="mt-3 max-w-3xl text-(--text-secondary)">
					Dette er behov Tablaid ønsker å møte gjennom utvikling av brukernær
					helseteknologi.
				</p>
			</div>
		</section>
	);
}

function SolutionSection() {
	return (
		<section className="mx-[7vw] py-20 section-dark">
			<div className="mx-auto max-w-(--max-w) px-6">
				<h2 className="text-3xl font-semibold text-white">
					Vårt første produkt – Tablaid-appen
				</h2>
				<p className="mt-4 max-w-3xl text-(--text-secondary)">
					Tablaid-appen samler flere beslektede helsebehov i én løsning, med
					brukerens selvbestemmelse som et sentralt prinsipp.
				</p>
				<div className="grid gap-6 mt-8 sm:grid-cols-2">
					{functions.map((item) => (
						<article key={item.title} className="card">
							<h3 className="text-lg font-semibold text-emerald-300">
								{item.title}
							</h3>
							<p className="mt-3 text-(--text-secondary)">{item.text}</p>
						</article>
					))}
				</div>
			</div>
		</section>
	);
}

function DistinctionSection() {
	return (
		<section className="mx-[7vw] py-16 section-dark">
			<div className="mx-auto max-w-(--max-w) px-6">
				<h2 className="text-3xl font-semibold text-white">
					Det som kjennetegner Tablaid
				</h2>
				<p className="mt-4 max-w-3xl text-(--text-secondary)">
					Tablaids særpreg ligger i samspillet mellom funksjonene, fremfor i den
					enkelte funksjonen alene. Medisinskapet og SmartTag gir brukeren et
					praktisk verktøy for daglige medisinrutiner. Medisininformasjonen
					benyttes også til å synliggjøre relevante helsefremmende tilbud, mens
					Profildeling gjør det mulig å involvere mennesker brukeren har tillit
					til. Funksjonskartlegging tilfører et langsiktig perspektiv på egen
					helse og funksjon.
				</p>
				<p className="mt-3 max-w-3xl text-(--text-secondary)">
					Utviklingen av appen og den tilhørende organisasjonsplattformen har
					samtidig gitt Tablaid et teknologisk fundament og kompetanse som kan
					videreføres til nye anvendelsesområder.
				</p>
			</div>
		</section>
	);
}

function StatusSection() {
	return (
		<section className="mx-[7vw] py-16 section-lighter">
			<div className="mx-auto max-w-(--max-w) px-6">
				<h2 className="text-3xl font-semibold text-white">
					Fra konsept til funksjonelt produkt
				</h2>
				<p className="mt-4 max-w-3xl text-(--text-secondary)">
					Tablaid har utviklet en funksjonell app for både Android og iOS, med
					tilhørende teknisk infrastruktur og en organisasjonsplattform for
					registrering og formidling av helsefremmende tilbud.
				</p>
				<p className="mt-3 max-w-3xl text-(--text-secondary)">
					Brukererfaringer, dokumentasjon av brukerverdi og videre
					produktutvikling står sentralt. Samtidig utforsker vi hvordan
					teknologien og kompetansen fra utviklingen av appen kan danne grunnlag
					for nye løsninger innen helse og omsorg.
				</p>

				<h3 className="mt-8 text-xl font-semibold text-emerald-300">
					Hva skal investeringene bidra til?
				</h3>
				<p className="mt-3 max-w-3xl text-(--text-secondary)">
					Videre investeringer kan bidra til å styrke Tablaids
					produktutvikling og kommersielle gjennomføringsevne. Nærmere
					informasjon om kapitalbehov, finansieringsplan og milepæler presenteres
					i dialog med aktuelle investorer.
				</p>
			</div>
		</section>
	);
}

function MarketSection() {
	return (
		<section className="mx-[7vw] py-16 section-dark">
			<div className="mx-auto max-w-(--max-w) px-6">
				<h2 className="text-3xl font-semibold text-white">
					Ett teknologisk fundament – flere markedsmuligheter
				</h2>
				<p className="mt-4 max-w-3xl text-(--text-secondary)">
					Gjennom eksisterende produktutvikling og videre anvendelse av
					teknologien ser Tablaid muligheter innen flere deler av helse- og
					omsorgssektoren. Mulige anvendelser omfatter digitale verktøy for
					privatpersoner og pårørende, formidling av tilbud fra kommuner og
					organisasjoner, og løsninger som kan støtte forebyggende helsearbeid
					og egenmestring.
				</p>
				<p className="mt-3 max-w-3xl text-(--text-secondary)">
					Disse mulighetene må videreutvikles på grunnlag av dokumenterte
					brukerbehov, faktisk bruk og relevante avklaringer.
				</p>
			</div>
		</section>
	);
}

function BusinessModelSection() {
	return (
		<section className="mx-[7vw] py-16 section-lighter">
			<div className="mx-auto max-w-(--max-w) px-6">
				<h2 className="text-3xl font-semibold text-white">
					Fra produktutvikling til gjentakende inntekter
				</h2>
				<p className="mt-4 max-w-3xl text-(--text-secondary)">
					Tablaids kommersielle strategi bygger på å utvikle løsninger som
					tilfører verdi for privatpersoner, organisasjoner og helse- og
					omsorgsaktører. Behovsdrevne utviklingsoppdrag og betalte
					pilotprosjekter kan danne grunnlag for videre produktutvikling,
					dokumentasjon av kundeverdi og langsiktige kundeavtaler.
				</p>
				<p className="mt-3 max-w-3xl text-(--text-secondary)">
					Gjennom gjenbruk og videreutvikling av eksisterende teknologi ønsker
					vi å utvikle løsninger som kan tilpasses flere kunder og
					markedsområder. Mulige fremtidige inntektsmuligheter omfatter
					abonnementsbaserte tjenester, avtaler med organisasjoner, betalte
					utviklingsoppdrag og pilotprosjekter, samt lisens-, drifts- og
					serviceavtaler. Dette beskriver muligheter, ikke etablerte
					inntektsstrømmer. Brukernes tillit, personvern og selvbestemmelse skal
					ivaretas i selskapets kommersielle utvikling.
				</p>
			</div>
		</section>
	);
}

function TeamSection() {
	return (
		<section className="mx-[7vw] py-16 section-dark">
			<div className="mx-auto max-w-(--max-w) px-6">
				<h2 className="text-3xl font-semibold text-white">
					Helsefaglig innsikt møter teknologisk kompetanse
				</h2>
				<p className="mt-4 max-w-3xl text-(--text-secondary)">
					Tablaid har sitt utspring i helsefaglig erfaring og et ønske om å
					utvikle digitale løsninger med utgangspunkt i reelle brukerbehov.
					Teamet kombinerer helsefaglig innsikt med kompetanse innen
					programvareutvikling, produktutvikling og kommersialisering. Vi
					arbeider for å videreutvikle løsningene i dialog med brukere og
					relevante samarbeidspartnere.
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
		<section className="px-6 py-20 section-soft">
			<div className="mx-auto max-w-(--max-w) text-center">
				<h2 className="text-3xl font-semibold text-white">
					La oss ta en samtale
				</h2>
				<p className="max-w-3xl mx-auto mt-4 text-(--text-secondary)">
					Vi ønsker dialog med investorer og strategiske samarbeidspartnere som
					er interessert i Tablaids videre utvikling. Ta gjerne kontakt for en
					nærmere presentasjon av selskapet, løsningene våre og mulighetene for
					videre samarbeid.
				</p>
				<Link href="/kontakt" className="button-primary mt-7 inline-flex">
					Kontakt Tablaid om investering og samarbeid
				</Link>
			</div>
		</section>
	);
}
