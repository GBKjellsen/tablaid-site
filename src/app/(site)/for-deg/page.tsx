import Link from "next/link";

const sharingChoices = [
	{
		title: "Du velger hvem du deler med",
		text: "Du bestemmer hvilke personer du vil gi tilgang til informasjon fra profilen din.",
	},
	{
		title: "Du velger hva du deler",
		text: "Du kan tilpasse delingen til hver enkelt kontakt, innenfor delingsmulighetene i appen. Du trenger ikke dele det samme med alle.",
	},
	{
		title: "Andre kan se – ikke endre",
		text: "Personene du deler med, får innsyn i opplysningene du har gitt dem tilgang til. De kan ikke endre opplysningene i profilen din gjennom delingsfunksjonen.",
	},
	{
		title: "Du kan avslutte delingen",
		text: "Deling er frivillig. Du kan avslutte den når du ikke lenger ønsker at personen skal ha tilgang.",
	},
];

const sharingSteps = [
	{
		title: "Del din personlige kode",
		text: "Når du oppretter konto, får du en personlig kode. Hvis du ønsker å dele informasjon med en pårørende, kan du gi koden til personen du vil dele med.",
	},
	{
		title: "Den pårørende ber om tilgang",
		text: "Ved hjelp av koden kan personen sende deg en forespørsel om tilgang.",
	},
	{
		title: "Du godkjenner forespørselen",
		text: "Du bestemmer om forespørselen skal godkjennes, og hvilke opplysninger du ønsker å dele med personen.",
	},
	{
		title: "Du beholder kontrollen",
		text: "Du kan avslutte delingen når du ønsker det.",
	},
];

export default function ForDegPage() {
	return (
		<main>
			<HeroSection />
			<FunctionAssessmentSection />
			<SharingSection />
			<SharingStepsSection />
			<PrivacySection />
			<OffersSection />
		</main>
	);
}

function HeroSection() {
	return (
		<section className="section-dark mx-[7vw] px-6 py-20 sm:py-24">
			<div className="mx-auto max-w-(--max-w) text-center">
				<h1 className="text-4xl font-bold text-white sm:text-5xl">
					Du bestemmer hvordan Tablaid passer inn i hverdagen din
				</h1>
				<p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-(--text-secondary)">
					Tablaid gjør det enklere å følge opp egen helse og støtte mennesker du
					bryr deg om. Noen ønsker først og fremst hjelp til å holde orden på
					medisinene sine, mens andre ønsker å følge med på eget funksjonsnivå
					eller finne relevante helsefremmende tilbud. For andre kan Tablaid være
					et verktøy for å støtte noen som har valgt å dele informasjon med dem.
					Behovene kan endre seg over tid, og du velger selv hvordan du ønsker å
					bruke Tablaid.
				</p>
			</div>
		</section>
	);
}

function FunctionAssessmentSection() {
	return (
		<section
			id="funksjonskartlegging"
			className="mx-[7vw] scroll-mt-24 py-20 section-lighter"
		>
			<div className="mx-auto max-w-(--max-w) px-6">
				<div className="max-w-3xl mx-auto">
					<h2 className="text-3xl font-semibold text-white">
						Funksjonskartlegging – hvordan mestrer du hverdagen?
					</h2>
					<p className="mt-4 text-(--text-secondary)">
						Endringer i helse og funksjonsnivå skjer ofte gradvis. Det kan
						derfor være vanskelig å legge merke til at daglige gjøremål blir mer
						krevende eller at behovet for støtte endrer seg.
					</p>
					<p className="mt-3 text-(--text-secondary)">
						I Tablaid kan du gjennom åtte spørsmål om hvordan du mestrer ulike
						deler av hverdagen, få en indikasjon på eget funksjonsnivå. Resultatet
						presenteres på en skala med ni nivåer.
					</p>
					<p className="mt-3 text-(--text-secondary)">
						Ved å gjenta egenkartleggingen med jevne mellomrom kan du bli mer
						bevisst på endringer i eget funksjonsnivå og hvordan du mestrer
						hverdagen over tid.
					</p>
					<p className="mt-3 text-(--text-secondary)">
						Egenkartleggingen er foreløpig primært tilpasset personer fra 65 år
						og oppover, men kan også være relevant for yngre personer med
						helseutfordringer.
					</p>
					<p className="mt-3 text-(--text-secondary)">
						Tablaids egenkartlegging er inspirert av Clinical Frailty Scale
						(CFS). Egenkartleggingen er ikke en validert klinisk CFS-vurdering
						og erstatter ikke en faglig vurdering fra helsepersonell.
					</p>
				</div>
			</div>
		</section>
	);
}

function SharingSection() {
	return (
		<section id="profildeling" className="mx-[7vw] scroll-mt-24 py-20 section-dark">
			<div className="mx-auto max-w-(--max-w) px-6">
				<div className="max-w-3xl mx-auto">
					<h2 id="deling" className="text-3xl font-semibold text-center text-white">
						Profildeling – støtte uten å gi fra deg kontrollen
					</h2>
					<p className="mt-4 text-(--text-secondary)">
						Å ta vare på egen helse betyr ikke nødvendigvis at du må gjøre alt
						alene. Med Profildeling i Tablaid kan du gi familie, pårørende eller
						andre du har tillit til, innsyn i utvalgt informasjon. Det kan gjøre
						det enklere for dem å forstå hvordan de kan støtte deg, samtidig som
						du beholder selvstendigheten og kontrollen over egne opplysninger.
					</p>
					<p className="mt-3 text-(--text-secondary)">
						For dem som står deg nær, kan det også gi trygghet å ha tilgang til
						relevant informasjon når du selv ønsker å dele den.
					</p>
					<p className="mt-3 text-(--text-secondary)">
						På sikt ønsker vi også å legge til rette for deling av innsikt fra
						funksjonskartleggingen, slik at du og dine nærmeste kan få et bedre
						grunnlag for samtaler om endringer i hverdagen. Hvilke opplysninger
						og eventuell historikk som kan deles, er ikke endelig avklart.
					</p>
					<h3 className="mt-8 text-xl font-semibold text-white">
						Når kan profildeling være nyttig?
					</h3>
					<p className="mt-3 text-(--text-secondary)">
						Kanskje ønsker du at en pårørende skal kunne hjelpe deg med å holde
						oversikt over medisinene dine, følge opp medisinrutinene eller minne
						deg på at en medisin snart må fornyes.
					</p>
					<p className="mt-3 text-(--text-secondary)">
						Du kan også dele informasjon om lavterskeltilbud, slik at dere
						sammen kan utforske aktiviteter og muligheter som kan være relevante
						for deg.
					</p>
					<p className="mt-3 text-(--text-secondary)">
						Profildeling kan være særlig nyttig dersom menneskene du ønsker å
						involvere, bor et annet sted eller ikke har anledning til å møte deg
						så ofte.
					</p>
					<h3 className="mt-8 text-xl font-semibold text-white">
						Dette kan du dele
					</h3>
					<p className="mt-3 text-(--text-secondary)">
						Innenfor delingsmulighetene i appen kan du blant annet velge å dele:
					</p>
					<ul className="mt-3 space-y-2 list-disc list-inside text-(--text-secondary)">
						<li>Medisiner og dosering.</li>
						<li>Registrert medisininntak.</li>
						<li>Egne notater.</li>
						<li>Beholdning og påminnelser.</li>
						<li>Lavterskeltilbud.</li>
					</ul>
				</div>

				<h3 className="mt-10 text-2xl font-semibold text-center text-white">
					Du beholder kontrollen over dine opplysninger
				</h3>
				<div className="grid gap-6 mt-10 sm:grid-cols-2">
					{sharingChoices.map((choice) => (
						<article key={choice.title} className="card">
							<h4 className="text-lg font-semibold text-emerald-300">
								{choice.title}
							</h4>
							<p className="mt-3 text-(--text-secondary)">{choice.text}</p>
						</article>
					))}
				</div>
			</div>
		</section>
	);
}

function SharingStepsSection() {
	return (
		<section className="mx-[7vw] py-20 section-lighter">
			<div className="mx-auto max-w-(--max-w) px-6">
				<h2 className="text-3xl font-semibold text-center text-white">
					Slik kommer du i gang med Profildeling
				</h2>
				<ol className="grid gap-6 mt-8 list-none sm:grid-cols-2">
					{sharingSteps.map((step, index) => (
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

function PrivacySection() {
	return (
		<section className="mx-[7vw] py-16 section-dark">
			<div className="mx-auto max-w-(--max-w) px-6">
				<h2 className="text-2xl font-semibold text-white">
					Personvern og kontroll
				</h2>
				<p className="mt-4 max-w-3xl text-(--text-secondary)">
					Opplysninger om egen helse er personlige. I Tablaid velger du selv om
					du ønsker å dele informasjon med andre, og hvilke opplysninger du gir
					dem tilgang til.
				</p>
				<p className="mt-3 max-w-3xl text-(--text-secondary)">
					Informasjonen du registrerer i appen, brukes blant annet til å gi deg
					oversikt over egne medisiner, innsikt i eget funksjonsnivå og forslag
					til relevante lavterskeltilbud. Vi legger vekt på personvern og
					informasjonssikkerhet i utviklingen av Tablaid.
				</p>
				<p className="mt-3 max-w-3xl text-(--text-secondary)">
					Personvernsiden inneholder foreløpig informasjon, ikke en fullstendig
					personvernerklæring.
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

function OffersSection() {
	return (
		<section className="mx-[7vw] py-20 section-lighter">
			<div className="mx-auto max-w-(--max-w) px-6 text-center">
				<h2 className="text-3xl font-semibold text-white">
					Finn tilbud og møteplasser
				</h2>
				<p className="mx-auto mt-4 max-w-3xl text-(--text-secondary)">
					Med utgangspunkt i medisinene du har registrert i Medisinskapet, viser
					Tablaid forslag til helsefremmende tilbud som kan være relevante for
					deg. Du kan blant annet bli kjent med aktiviteter, kurs,
					selvhjelpsgrupper og møteplasser i nærmiljøet ditt.
				</p>
				<p className="mx-auto mt-3 max-w-3xl text-(--text-secondary)">
					Det er du som vurderer om et tilbud passer for deg. Forslagene i appen
					er ikke individuelle medisinske anbefalinger.
				</p>
				<Link
					href="/lavterskeltilbud"
					className="inline-flex mt-6 button-primary"
				>
					Utforsk lavterskeltilbud
				</Link>
			</div>
		</section>
	);
}
