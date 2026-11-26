import Link from "next/link";

const offerTypes = [
	"Støtte- og samtalegrupper",
	"Informasjonsmøter og seminarer",
	"Kurs og temakvelder",
	"Tilbud fra pasient- og interesseorganisasjoner",
	"Aktiviteter og møteplasser med helserelatert tematikk",
	"Fysiske aktiviteter og tilrettelagte treningstilbud",
	"Aktiviteter som støtter forebygging, habilitering og rehabilitering",
];

const steps = [
	"Registrer deg og logg inn i Tablaid-appen.",
	"Utforsk tilgjengelige tilbud.",
	"Les informasjonen om målgruppe, innhold og arrangør.",
	"Vurder selv om du ønsker å gå videre med tilbudet.",
	"Følg informasjonen om kontakt eller påmelding som er oppgitt for tilbudet.",
];

export default function LavterskeltilbudPage() {
	return (
		<main>
			<HeroSection />
			<HealthAndFunctionSection />
			<FuturePossibilitiesSection />
			<OfferTypesSection />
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
					Aktivitet, kunnskap og sosialt fellesskap kan være viktige deler av et
					godt og selvstendig liv. Lavterskeltilbud samler informasjon om
					aktiviteter og tilbud slik at det blir enklere å oppdage muligheter
					som kan være relevante for deg.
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
					Medisinene vi bruker, kan være knyttet til ulike helseutfordringer og
					behandlingsbehov. Tablaids ambisjon er å knytte informasjon om
					registrerte medisiner og deres bruksområder til relevante
					helsefremmende aktiviteter og tilbud.
				</p>
				<p className="mt-3 max-w-3xl text-(--text-secondary)">
					På denne måten ønsker vi å gjøre det enklere å oppdage muligheter
					også uten at du på forhånd vet hva du skal lete etter. Medisinskapet
					og Lavterskeltilbud skal utfylle hverandre.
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
					Lavterskeltilbud kan for eksempel være:
				</p>
				<ul className="mt-4 space-y-2 list-disc list-inside text-(--text-secondary)">
					{offerTypes.map((type) => (
						<li key={type}>{type}</li>
					))}
				</ul>
				<p className="mt-6 max-w-3xl text-(--text-secondary)">
					Hvilke tilbud som er tilgjengelige, vil avhenge av hva organisasjonene
					registrerer og hva som blir godkjent for publisering.
				</p>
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
					Tilbud fra kontrollerte organisasjoner
				</h2>
				<p className="mt-4 max-w-3xl text-(--text-secondary)">
					Organisasjoner må vurderes av Tablaid før de kan publisere tilbud
					gjennom plattformen. Vi kontrollerer at organisasjonen er en reell og
					aktiv aktør, og går gjennom informasjonen som sendes inn om tilbudet
					før publisering.
				</p>
				<p className="mt-3 max-w-3xl text-(--text-secondary)">
					Kontrollen er ikke en garanti for kvaliteten på selve aktiviteten
					eller for at tilbudet passer for alle. Du bør lese informasjonen
					nøye og kontakte arrangøren dersom du trenger flere opplysninger.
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
					Organisasjoner som publiserer tilbud i Tablaid, får ikke tilgang til
					identiteten din eller dine individuelle helseopplysninger gjennom
					tilbudsplattformen. Dersom du selv velger å kontakte en organisasjon,
					bestemmer du hvilke opplysninger du ønsker å gi i den forbindelse.
				</p>
			</div>
		</section>
	);
}

function OrganizationsCtaSection() {
	return (
		<section className="px-6 py-20 section-soft">
			<div className="mx-auto max-w-(--max-w) text-center">
				<h2 className="text-3xl font-semibold text-white">
					Har organisasjonen deres et relevant tilbud?
				</h2>
				<p className="max-w-3xl mx-auto mt-4 text-(--text-secondary)">
					Organisasjoner kan søke om registrering og sende inn tilbud for
					vurdering. Det er for tiden ingen avgift for å publisere tilbud i
					Tablaid.
				</p>
				<div className="flex flex-col justify-center gap-3 mt-7 sm:flex-row">
					<Link href="/organisasjoner" className="button-primary">
						For organisasjoner
					</Link>
					<Link href="/personvern" className="button-secondary">
						Les om personvern
					</Link>
				</div>
			</div>
		</section>
	);
}
