import Link from "next/link";

const offerTypes = [
	"Kommunale frisklivstilbud og tilrettelagte aktivitetstilbud",
	"Lokale selvhjelps- og mestringsgrupper",
	"Sosiale møteplasser og fellesskap",
	"Tilbud i regi av frivillige organisasjoner og pasientforeninger",
	"Kurs, veiledning og kunnskapsformidling om helse og livsmestring",
];

const steps = [
	"Registrer deg og logg inn i Tablaid-appen.",
	"Legg til medisinene dine i Medisinskapet. Du kan også tilpasse informasjonen om hva du bruker dem for.",
	"Under «Tilbud for deg» viser appen automatisk forslag til tilbud og aktiviteter som kan være relevante for deg.",
	"Les mer om tilbudets innhold, målgruppe, arrangør, tilgjengelighet og eventuell kostnad.",
	"Dersom du ønsker å delta, følger du arrangørens informasjon om kontakt eller påmelding.",
];

export default function LavterskeltilbudPage() {
	return (
		<main>
			<HeroSection />
			<OfferTypesSection />
			<HealthAndFunctionSection />
			<FuturePossibilitiesSection />
			<HowToSection />
			<ControlledOrganizationsSection />
			<YourChoiceSection />
			<PrivacySection />
			<OrganizationsCtaSection />
		</main>
	);
}

function HeroSection() {
	return (
		<section className="section-dark mx-[7vw] px-6 py-20 sm:py-24">
			<div className="mx-auto max-w-(--max-w) text-center">
				<h1 className="text-4xl font-bold text-white sm:text-5xl">
					Lavterskeltilbud – muligheter for helse, fellesskap og mestring
				</h1>
				<p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-(--text-secondary)">
					Å ta vare på egen helse handler om mer enn medisiner og behandling.
					Fysisk aktivitet, kunnskap, sosialt fellesskap og støtte fra andre kan
					være viktige deler av et godt og selvstendig liv. Lavterskeltilbud er
					aktiviteter og tjenester som er lett tilgjengelige, ofte gratis eller
					til en lav kostnad, og som normalt ikke krever henvisning. Tablaid
					samler informasjon om slike tilbud og gjør det enklere å oppdage
					muligheter som kan være relevante for deg.
				</p>
				<p className="mx-auto mt-3 max-w-3xl text-(--text-secondary)">
					Hvilke tilbud du finner i Tablaid, vil avhenge av hvor du bor, og
					hvilke tilbud kommuner, organisasjoner og andre aktører har gjort
					tilgjengelige gjennom plattformen.
				</p>
			</div>
		</section>
	);
}

function HealthAndFunctionSection() {
	return (
		<section className="mx-[7vw] py-20 section-lighter">
			<div className="mx-auto max-w-(--max-w) px-6">
				<h2 className="text-3xl font-semibold text-white">
					Ta vare på det du har – og utvikle nye muligheter
				</h2>
				<div className="mt-8 grid gap-6 lg:grid-cols-3">
					<article className="card">
						<h3 className="text-lg font-semibold text-emerald-300">
							Forebygging og vedlikehold av egen helse
						</h3>
						<p className="mt-3 text-(--text-secondary)">
							Du trenger ikke ha opplevd sykdom eller funksjonstap for å ha
							nytte av helsefremmende aktiviteter. Gode vaner, fysisk og sosial
							aktivitet og kunnskap kan bidra til å opprettholde helse og
							funksjon over tid.
						</p>
					</article>
					<article className="card">
						<h3 className="text-lg font-semibold text-emerald-300">
							Habilitering – utvikling og mestring
						</h3>
						<p className="mt-3 text-(--text-secondary)">
							Habilitering handler om å utvikle og vedlikeholde ferdigheter og
							funksjon, og støtte muligheten til å delta i hverdagen, særlig for
							personer med medfødte eller tidlig ervervede funksjonsnedsettelser.
						</p>
					</article>
					<article className="card">
						<h3 className="text-lg font-semibold text-emerald-300">
							Rehabilitering – gjenvinne og styrke funksjon
						</h3>
						<p className="mt-3 text-(--text-secondary)">
							Rehabilitering handler om å gjenvinne, opprettholde eller forbedre
							funksjon og mestring etter sykdom, skade eller andre endringer i
							helsesituasjonen.
						</p>
					</article>
				</div>
				<p className="mt-6 max-w-3xl text-(--text-secondary)">
					Gjennom Lavterskeltilbud ønsker Tablaid å synliggjøre muligheter som
					kan støtte disse ulike behovene.
				</p>
			</div>
		</section>
	);
}

function FuturePossibilitiesSection() {
	return (
		<section className="mx-[7vw] py-16 section-dark">
			<div className="mx-auto max-w-(--max-w) px-6">
				<h2 className="text-3xl font-semibold text-white">
					Fra medisinoversikt til nye muligheter for egen helse
				</h2>
				<p className="mt-4 max-w-3xl text-(--text-secondary)">
					Det finnes mange gode helsefremmende tilbud, men det kan være
					vanskelig å vite hvilke som finnes, og hvilke som kan være relevante
					for egen livssituasjon. Tablaid benytter informasjon om bruksområdene
					til medisinene du har registrert i Medisinskapet, sammen med
					informasjon om hvor du bor, for å synliggjøre tilbud som kan være
					relevante for deg.
				</p>
				<p className="mt-3 max-w-3xl text-(--text-secondary)">
					En medisin kan ha flere bruksområder. I appen kan du derfor tilpasse
					informasjonen om hva du selv bruker medisinen for. Dette kan bidra
					til at forslagene du får, blir mer relevante for din situasjon. Du
					trenger ikke gjøre denne tilpasningen for å få forslag. Dersom du
					ikke endrer bruksområdene, tar Tablaid utgangspunkt i medisinens
					registrerte bruksområder.
				</p>
				<p className="mt-3 max-w-3xl text-(--text-secondary)">
					Forslagene vises automatisk under «Tilbud for deg» i appen når du har
					registrert medisiner i Medisinskapet. Slik kan du bli oppmerksom på
					aktiviteter og helsefremmende muligheter du ellers kanskje ikke
					ville ha kjent til.
				</p>
			</div>
		</section>
	);
}

function OfferTypesSection() {
	return (
		<section className="mx-[7vw] py-20 section-lighter">
			<div className="mx-auto max-w-(--max-w) px-6">
				<h2 className="text-3xl font-semibold text-white">
					Hvilke tilbud kan du finne?
				</h2>
				<p className="mt-4 text-(--text-secondary)">
					Dette kan blant annet være:
				</p>
				<ul className="mt-4 space-y-2 list-disc list-inside text-(--text-secondary)">
					{offerTypes.map((type) => (
						<li key={type}>{type}</li>
					))}
				</ul>
			</div>
		</section>
	);
}

function HowToSection() {
	return (
		<section className="mx-[7vw] py-20 section-dark">
			<div className="mx-auto max-w-(--max-w) px-6">
				<h2 className="text-3xl font-semibold text-white">
					Slik bruker du Lavterskeltilbud
				</h2>
				<ol className="grid gap-6 mt-8 list-none sm:grid-cols-2 lg:grid-cols-3">
					{steps.map((step, index) => (
						<li key={step} className="card">
							<p className="text-sm font-semibold text-emerald-300">
								Steg {index + 1}
							</p>
							<p className="mt-2 text-(--text-secondary)">{step}</p>
						</li>
					))}
				</ol>
			</div>
		</section>
	);
}

function ControlledOrganizationsSection() {
	return (
		<section className="mx-[7vw] py-16 section-lighter">
			<div className="mx-auto max-w-(--max-w) px-6">
				<h2 className="text-3xl font-semibold text-white">
					Hvem står bak tilbudene?
				</h2>
				<p className="mt-4 max-w-3xl text-(--text-secondary)">
					Tablaid formidler tilbud fra kommuner, frivillige organisasjoner,
					pasientforeninger og andre relevante aktører. Før en organisasjon kan
					publisere tilbud i Tablaid, gjennomgår vi informasjonen om
					organisasjonen og tilbudene den ønsker å formidle.
				</p>
				<p className="mt-3 max-w-3xl text-(--text-secondary)">
					Arrangøren er selv ansvarlig for tilbudets innhold, kvalitet og
					gjennomføring. Dersom du har spørsmål om et tilbud, kan du kontakte
					arrangøren direkte.
				</p>
			</div>
		</section>
	);
}

function YourChoiceSection() {
	return (
		<section className="mx-[7vw] py-16 section-dark">
			<div className="mx-auto max-w-(--max-w) px-6 text-center">
				<h2 className="text-3xl font-semibold text-white">
					Dine muligheter – dine valg
				</h2>
				<p className="max-w-3xl mx-auto mt-4 text-(--text-secondary)">
					Du vurderer selv hvilke tilbud som passer for deg. At et tilbud vises
					i Tablaid, betyr ikke at det er en medisinsk anbefaling eller at det
					nødvendigvis passer for alle.
				</p>
			</div>
		</section>
	);
}

function PrivacySection() {
	return (
		<section className="mx-[7vw] py-16 section-lighter">
			<div className="mx-auto max-w-(--max-w) px-6">
				<h2 className="text-2xl font-semibold text-white">Personvern</h2>
				<p className="mt-4 max-w-3xl text-(--text-secondary)">
					Informasjon om medisinene dine og deres bruksområder benyttes i Tablaid
					for å synliggjøre tilbud som kan være relevante for deg.
					Organisasjoner som publiserer tilbud i Tablaid, får ikke tilgang til
					identiteten din, medisinoversikten din eller andre individuelle
					helseopplysninger gjennom tilbudsplattformen.
				</p>
				<p className="mt-3 max-w-3xl text-(--text-secondary)">
					Dersom du selv velger å kontakte en arrangør eller melde deg på et
					tilbud, bestemmer du hvilke opplysninger du ønsker å dele. I vår
					personvernerklæring kan du lese mer om hvordan Tablaid behandler og
					beskytter personopplysningene dine.
				</p>
				<Link
					href="/personvern"
					className="mt-5 inline-block text-emerald-300 hover:text-emerald-200"
				>
					Les vår personvernerklæring →
				</Link>
			</div>
		</section>
	);
}

function OrganizationsCtaSection() {
	return (
		<section className="px-6 py-20 section-soft">
			<div className="mx-auto max-w-(--max-w) text-center">
				<h2 className="text-3xl font-semibold text-white">
					Har organisasjonen deres et helsefremmende tilbud?
				</h2>
				<p className="max-w-3xl mx-auto mt-4 text-(--text-secondary)">
					Tablaid ønsker å gjøre gode tilbud lettere å finne for mennesker som
					kan ha nytte av dem. Representerer du en kommune, pasientforening,
					frivillig organisasjon eller annen aktør som tilbyr helsefremmende
					aktiviteter, kunnskap eller støtte? Dere kan søke om registrering og
					gjøre tilbudene tilgjengelige for brukerne av Tablaid.
				</p>
				<div className="flex flex-col justify-center gap-3 mt-7 sm:flex-row">
					<Link href="/organisasjoner" className="button-primary">
						Les mer om mulighetene for organisasjoner
					</Link>
				</div>
			</div>
		</section>
	);
}
