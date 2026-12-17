import Link from "next/link";

const organizationTypes = [
	"Kommuner, frisklivssentraler og andre offentlige aktører",
	"Pasient- og interesseorganisasjoner",
	"Frivillige og ideelle organisasjoner",
	"Stiftelser og andre aktører som arbeider med folkehelse",
	"Apotek og andre relevante helseaktører",
	"Private tilbydere av relevante helsefremmende aktiviteter og tjenester",
];

const steps = [
	{
		title: "Registrer organisasjonen",
		text: "Opprett en organisasjonskonto på Tablaid.no og fyll ut opplysningene som kreves for å identifisere og vurdere organisasjonen.",
	},
	{
		title: "Beskriv tilbudet",
		text: "Legg inn informasjon om tilbudets innhold, målgruppe, praktiske gjennomføring og hvordan interesserte kan ta kontakt eller melde seg på.",
	},
	{
		title: "Send inn til vurdering",
		text: "Organisasjonen og informasjonen om hvert tilbud vurderes før publisering.",
	},
	{
		title: "Gjør tilbudet synlig",
		text: "Når tilbudet er publisert, kan det vises til brukere som kan ha interesse av det.",
	},
	{
		title: "Hold informasjonen oppdatert",
		text: "Sørg for at informasjonen om tilbudet, kontaktmuligheter og tidspunkt til enhver tid er korrekt og oppdatert.",
	},
];

export default function OrganisasjonerPage() {
	return (
		<main>
			<HeroSection />
			<BenefitsSection />
			<WhoSection />
			<HowItWorksSection />
			<TrustSection />
			<PrivacySection />
			<EstablishmentSection />
			<RegisterSection />
		</main>
	);
}

function HeroSection() {
	return (
		<section className="section-dark mx-[7vw] px-6 py-20 sm:py-24">
			<div className="mx-auto max-w-(--max-w) text-center">
				<h1 className="text-4xl font-bold text-white sm:text-5xl">
					Gjør gode tilbud synlige for dem som kan ha nytte av dem
				</h1>
				<p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-(--text-secondary)">
					Mange kommuner, frivillige organisasjoner, pasientforeninger og andre
					aktører tilbyr helsefremmende aktiviteter, kunnskap og støtte. En
					utfordring er å nå frem til mennesker som kan ha nytte av tilbudene,
					men som kanskje ikke kjenner til dem. Gjennom Tablaid kan
					organisasjoner gjøre tilbudene sine tilgjengelige for brukere som kan
					ha interesse av dem.
				</p>
				<Link href="/signup" className="button-primary mt-8 inline-flex">
					Søk om organisasjonskonto
				</Link>
			</div>
		</section>
	);
}

function BenefitsSection() {
	return (
		<section className="mx-[7vw] py-16 section-dark">
			<div className="mx-auto max-w-(--max-w) px-6">
				<h2 className="text-3xl font-semibold text-white">
					Hvorfor gjøre tilbudene deres tilgjengelige i Tablaid?
				</h2>
				<p className="mt-4 max-w-3xl text-(--text-secondary)">
					Tablaid er en supplerende formidlingskanal som kan hjelpe
					organisasjoner med å nå mennesker som ellers kanskje ikke ville ha
					kjent til tilbudene deres.
				</p>
				<p className="mt-3 max-w-3xl text-(--text-secondary)">
					Med utgangspunkt i bruksområdene til medisinene brukerne har
					registrert, eventuelle individuelle tilpasninger og geografisk
					relevans, synliggjør Tablaid tilbud som kan være relevante for den
					enkelte.
				</p>
				<p className="mt-4 text-(--text-secondary)">
					Dette gir organisasjonene mulighet til:
				</p>
				<ul className="mt-3 space-y-2 list-disc list-inside text-(--text-secondary)">
					<li>Nå frem til potensielt relevante målgrupper.</li>
					<li>Øke kjennskapen til eksisterende tilbud.</li>
					<li>Gjøre det enklere for nye deltakere å finne frem til tilbudene.</li>
					<li>
						Samle og administrere informasjon om egne tilbud gjennom
						organisasjonsplattformen.
					</li>
					<li>Bidra til helsefremmende og forebyggende arbeid.</li>
				</ul>
				<p className="mt-4 max-w-3xl text-(--text-secondary)">
					Formidlingen skjer uten at organisasjonene får tilgang til brukernes
					individuelle helse- eller legemiddelopplysninger gjennom
					tilbudsplattformen.
				</p>
			</div>
		</section>
	);
}

function WhoSection() {
	return (
		<section className="mx-[7vw] py-20 section-lighter">
			<div className="mx-auto max-w-(--max-w) px-6">
				<h2 className="text-3xl font-semibold text-white">
					Hvem kan registrere tilbud?
				</h2>
				<p className="mt-4 max-w-3xl text-(--text-secondary)">
					Tablaid ønsker å samarbeide med aktører som tilbyr helsefremmende
					aktiviteter, kunnskap, støtte eller møteplasser. Dette kan blant annet
					være:
				</p>
				<ul className="mt-4 space-y-2 list-disc list-inside text-(--text-secondary)">
					{organizationTypes.map((type) => (
						<li key={type}>{type}</li>
					))}
				</ul>
				<p className="mt-4 max-w-3xl text-(--text-secondary)">
					Både organisasjonene og tilbudene de ønsker å publisere, vurderes før
					publisering.
				</p>
			</div>
		</section>
	);
}

function HowItWorksSection() {
	return (
		<section className="mx-[7vw] py-20 section-dark">
			<div className="mx-auto max-w-(--max-w) px-6">
				<h2 className="text-3xl font-semibold text-white">Slik fungerer det</h2>
				<ol className="grid gap-6 mt-8 list-none sm:grid-cols-2">
					{steps.map((step, index) => (
						<li key={step.title} className="card">
							<p className="text-sm font-semibold text-emerald-300">
								Steg {index + 1}
							</p>
							<h3 className="mt-2 text-lg font-semibold text-white">
								{step.title}
							</h3>
							<p className="mt-3 text-(--text-secondary)">{step.text}</p>
						</li>
					))}
				</ol>
			</div>
		</section>
	);
}

function TrustSection() {
	return (
		<section className="mx-[7vw] py-16 section-lighter">
			<div className="mx-auto max-w-(--max-w) px-6">
				<h2 className="text-3xl font-semibold text-white">Kontroll og tillit</h2>
				<p className="mt-4 max-w-3xl text-(--text-secondary)">
					Vi vurderer organisasjoner som ønsker å registrere seg, og går
					gjennom informasjonen om hvert tilbud før det eventuelt publiseres.
					Målet er å gi brukerne tydelig informasjon om hvem som står bak
					tilbudet, og hva det innebærer.
				</p>
				<p className="mt-3 max-w-3xl text-(--text-secondary)">
					Organisasjonen har ansvar for at informasjon og kontakt- eller
					påmeldingsopplysninger er korrekte og oppdaterte, samt for innhold,
					gjennomføring og eventuell oppfølging av personer som tar kontakt.
					Tablaids kontroll er ikke en garanti for kvaliteten på aktiviteten
					eller for at tilbudet passer for alle.
				</p>
			</div>
		</section>
	);
}

function PrivacySection() {
	return (
		<section className="mx-[7vw] py-16 section-dark">
			<div className="mx-auto max-w-(--max-w) px-6">
				<h2 className="text-3xl font-semibold text-white">
					Personvern og innsikt
				</h2>
				<p className="mt-4 max-w-3xl text-(--text-secondary)">
					Tablaid gjør det mulig å formidle tilbud til potensielt relevante
					målgrupper uten at organisasjonene får tilgang til brukernes identitet,
					individuelle helseopplysninger eller medisinoversikt gjennom
					tilbudsplattformen.
				</p>
				<p className="mt-3 max-w-3xl text-(--text-secondary)">
					Som en del av videreutviklingen ønsker vi å tilby organisasjonene
					anonymisert og aggregert statistikk om blant annet synlighet og
					interesse for egne tilbud. Slik innsikt kan gi organisasjonene et
					bedre grunnlag for å forstå interessen for tilbudene sine og
					videreutvikle disse. Nærmere informasjon vil bli tilgjengelig når
					funksjonaliteten er avklart.
				</p>
				<Link
					href="/personvern"
					className="mt-5 inline-block text-emerald-300 hover:text-emerald-200"
				>
					Les foreløpig informasjon om personvern →
				</Link>
			</div>
		</section>
	);
}

function EstablishmentSection() {
	return (
		<section className="mx-[7vw] py-16 section-lighter">
			<div className="mx-auto max-w-(--max-w) px-6">
				<h2 className="text-3xl font-semibold text-white">
					Bli med i etableringsfasen
				</h2>
				<p className="mt-4 max-w-3xl text-(--text-secondary)">
					Vi er i gang med å bygge opp en bred oversikt over helsefremmende
					tilbud og inviterer relevante organisasjoner til å ta del i
					etableringen av plattformen.
				</p>
				<p className="mt-3 max-w-3xl text-(--text-secondary)">
					I etableringsfasen er det kostnadsfritt å registrere organisasjonen og
					publisere tilbud i Tablaid. Etter hvert som plattformen videreutvikles,
					vil vi kunne tilby ytterligere funksjonalitet og tjenester for
					organisasjoner. Informasjon om eventuelle fremtidige priser og vilkår
					vil bli gjort tilgjengelig i god tid.
				</p>
			</div>
		</section>
	);
}

function RegisterSection() {
	return (
		<section className="px-6 py-20 section-soft">
			<div className="mx-auto max-w-(--max-w) text-center">
				<h2 className="text-3xl font-semibold text-white">
					Vil dere registrere organisasjonen deres?
				</h2>
				<p className="max-w-3xl mx-auto mt-4 text-(--text-secondary)">
					Les gjennom registreringskravene og informasjonen som skal oppgis,
					før dere oppretter konto.
				</p>
				<div className="flex flex-col justify-center gap-3 mt-7 sm:flex-row">
					<Link href="/signup" className="button-primary">
						Opprett organisasjonskonto
					</Link>
					<Link href="/login" className="button-secondary">
						Logg inn som organisasjon
					</Link>
				</div>
				<p className="mt-4 text-sm text-(--text-secondary)">
					Har dere spørsmål om registrering eller publisering?{" "}
					<Link href="/kontakt" className="text-emerald-300 hover:text-emerald-200">
						Kontakt oss
					</Link>
				</p>
			</div>
		</section>
	);
}
