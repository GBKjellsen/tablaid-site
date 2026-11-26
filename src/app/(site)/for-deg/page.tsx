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
		text: "Delingen blir ikke etablert før du har bekreftet tilgangen. Det er du som bestemmer om forespørselen skal godkjennes.",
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
					Tablaid er for voksne som ønsker bedre oversikt over egen helsehverdag.
					Noen ønsker først og fremst hjelp til å holde orden på medisinene sine.
					Andre har nytte av støtte fra mennesker de stoler på eller ønsker å
					finne relevante aktiviteter. Behovene kan endre seg over tid, og du
					velger selv hvilke funksjoner du bruker.
				</p>
			</div>
		</section>
	);
}

function SharingSection() {
	return (
		<section id="deling" className="mx-[7vw] scroll-mt-24 py-20 section-dark">
			<div className="mx-auto max-w-(--max-w) px-6">
				<div className="max-w-3xl mx-auto">
					<h2 className="text-3xl font-semibold text-center text-white">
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
					<h3 className="mt-8 text-xl font-semibold text-white">
						Når kan profildeling være nyttig?
					</h3>
					<p className="mt-3 text-(--text-secondary)">
						Kanskje ønsker du at en pårørende skal ha oversikt over enkelte av
						medisinene dine, eller kunne hjelpe deg med praktiske oppgaver
						knyttet til medisinrutinene.
					</p>
					<p className="mt-3 text-(--text-secondary)">
						Profildeling kan også være nyttig dersom behovet for støtte endrer
						seg over tid, eller dersom menneskene du ønsker å involvere, bor et
						annet sted.
					</p>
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
					Legemiddelopplysninger er personlige. Før du deler informasjon, bør du
					vite hvilke opplysninger den andre personen får tilgang til.
				</p>
				<p className="mt-4 text-sm text-slate-400">
					Personvernsiden venter på oppdatering.
				</p>
				<Link href="/personvern" className="mt-5 inline-block text-emerald-300 hover:text-emerald-200">
					Les om personvern →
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
					Gjennom Lavterskeltilbud kan du utforske aktiviteter, grupper, kurs
					og møteplasser som kan støtte egen helse og funksjon. Logg inn i appen
					for å se tilbudene og finne informasjon om hvordan du eventuelt kan
					delta.
				</p>
				<p className="mx-auto mt-3 max-w-3xl text-(--text-secondary)">
					Det er du som vurderer om et tilbud passer for deg. At et tilbud er
					oppført i Tablaid, betyr ikke at det er en medisinsk anbefaling eller
					at det nødvendigvis passer for alle.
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
