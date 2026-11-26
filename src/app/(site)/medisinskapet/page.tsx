import Image from "next/image";
import Link from "next/link";

const features = [
	{
		title: "Samle medisinene dine på ett sted",
		text: "Få en samlet oversikt over medisinene du har registrert, med informasjon om dosering, inntak og beholdning.",
	},
	{
		title: "Få støtte til å huske medisinene dine",
		text: "Bruk påminnelser som støtte for dine daglige medisinrutiner.",
	},
	{
		title: "Registrer medisininntak",
		text: "Registrer når du har tatt medisinene dine og følg med på egne rutiner. Der funksjonen er tilgjengelig, kan du også registrere uteblitt inntak og eventuelt notere årsaken.",
	},
	{
		title: "Hold oversikt over beholdningen",
		text: "Følg med på hvor mye du har igjen. Påminnelser om etterfylling kan gjøre det enklere å planlegge før du går tom.",
	},
	{
		title: "Finn og legg til medisiner",
		text: "Søk i legemiddeldatabasen eller bruk tilgjengelige skannefunksjoner for å legge til medisiner.",
	},
	{
		title: "Legg til egne notater",
		text: "Noter spørsmål, endringer eller opplevde bivirkninger du ønsker å huske eller ta opp med lege eller apotek.",
	},
];

const steps = [
	{
		title: "Legg til medisinene dine",
		text: "Søk i legemiddeldatabasen eller bruk støttet skanning av strekkode eller QR-kode der dette er tilgjengelig.",
	},
	{
		title: "Tilpass medisinoversikten din",
		text: "Registrer dosering og hyppighet i tråd med instruksjonene fra lege eller apotek.",
	},
	{
		title: "Etabler dine egne rutiner",
		text: "Bruk påminnelser og beholdningsoversikten som støtte i hverdagen.",
	},
	{
		title: "Registrer og følg med",
		text: "Registrer medisininntak manuelt eller ved hjelp av SmartTag. Følg med på egne registreringer og legg til notater ved behov.",
	},
];

export default function MedisinskapetPage() {
	return (
		<main>
			<HeroSection />
			<FeaturesSection />
			<SmartTagSection />
			<GettingStartedSection />
			<MedicationAdviceSection />
			<SharingSection />
			<ImportantInformationSection />
			<FAQSection />
		</main>
	);
}

function HeroSection() {
	return (
		<section className="section-dark mx-[7vw] px-6 py-20 sm:py-24">
			<div className="mx-auto grid max-w-(--max-w) items-center gap-10 lg:grid-cols-2">
				<div>
					<h1 className="text-4xl font-bold text-white sm:text-5xl">
						Medisinskapet – bedre oversikt og enklere medisinrutiner
					</h1>
					<p className="mt-6 text-lg leading-relaxed text-(--text-secondary)">
						Medisinskapet i Tablaid gir deg en samlet oversikt over medisinene
						dine og praktiske verktøy som kan gjøre det enklere å følge opp
						medisinrutinene i hverdagen. Med SmartTag kan du også forenkle
						registreringen av medisininntak.
					</p>
				</div>
				<div className="relative mx-auto w-full max-w-md overflow-hidden rounded-3xl border border-white/10 bg-slate-900/60">
					<Image
						src="/app-hand.png"
						alt="Tablaid-appen på en mobiltelefon"
						width={900}
						height={700}
						className="h-auto w-full object-cover"
						priority
					/>
				</div>
			</div>
		</section>
	);
}

function FeaturesSection() {
	return (
		<section className="mx-[7vw] py-20 section-lighter">
			<div className="mx-auto max-w-(--max-w) px-6">
				<h2 className="text-3xl font-semibold text-white">
					Hva kan du gjøre med Medisinskapet?
				</h2>
				<div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
					{features.map((feature) => (
						<article key={feature.title} className="card">
							<h3 className="text-lg font-semibold text-emerald-300">
								{feature.title}
							</h3>
							<p className="mt-3 text-(--text-secondary)">
								{feature.text}
							</p>
						</article>
					))}
				</div>
			</div>
		</section>
	);
}

function GettingStartedSection() {
	return (
		<section className="mx-[7vw] py-20 section-lighter">
			<div className="mx-auto max-w-(--max-w) px-6">
				<h2 className="text-3xl font-semibold text-white">
					Slik kommer du i gang med Medisinskapet
				</h2>
				<ol className="mt-8 grid list-none gap-6 sm:grid-cols-2">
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

function SmartTagSection() {
	return (
		<section className="mx-[7vw] py-16 section-dark">
			<div className="mx-auto grid max-w-(--max-w) items-center gap-8 px-6 md:grid-cols-[1fr_auto]">
				<div>
					<h2 className="text-3xl font-semibold text-white">
						Tablaid SmartTag – enklere registrering av medisininntak
					</h2>
					<p className="mt-4 max-w-3xl text-(--text-secondary)">
						Med Tablaid SmartTag kan du registrere medisininntak ved å holde
						mobilen mot en NFC-brikke, uten å måtte lete frem det aktuelle
						legemidlet manuelt i appen.
					</p>
					<p className="mt-3 max-w-3xl text-(--text-secondary)">
						SmartTag er et alternativ til manuell registrering og en integrert
						del av Medisinskapet.
					</p>
					<p className="mt-3 max-w-3xl text-(--text-secondary)">
						Medisinskapet gir deg oversikten. SmartTag gjør det enklere å bruke
						den i hverdagen.
					</p>
					<p className="mt-3 max-w-3xl text-(--text-secondary)">
						Funksjonen krever en kompatibel mobiltelefon og støttet NFC-brikke.
					</p>
					<div className="mt-6 flex flex-col gap-3 sm:flex-row">
						<Link href="/smarttag" className="button-primary">
							Les mer om Smarttags her
						</Link>
						<Link href="/smarttag/order" className="button-secondary">
							Bestill SmartTags
						</Link>
					</div>
				</div>
				<Image
					src="/SmartTag.png"
					alt="SmartTag NFC-etikett"
					width={180}
					height={180}
					className="mx-auto h-auto w-36 rounded-xl"
				/>
			</div>
		</section>
	);
}

function MedicationAdviceSection() {
	return (
		<section className="mx-[7vw] py-16 section-dark">
			<div className="mx-auto max-w-(--max-w) px-6 text-center">
				<h2 className="text-3xl font-semibold text-white">
					Legemiddelvett – kunnskap for gode medisinrutiner
				</h2>
				<p className="mx-auto mt-3 max-w-2xl text-(--text-secondary)">
					Finn praktiske råd om bruk og oppbevaring av medisiner, rutiner og
					spørsmål det kan være nyttig å ta opp med lege eller apotek.
				</p>
				<Link
					href="/medisinskapet/legemiddelvett"
					className="mt-5 inline-block text-emerald-300 hover:text-emerald-200"
				>
					Les Legemiddelvett →
				</Link>
			</div>
		</section>
	);
}

function SharingSection() {
	return (
		<section className="mx-[7vw] py-16 section-lighter">
			<div className="mx-auto max-w-(--max-w) px-6 text-center">
				<h2 className="text-3xl font-semibold text-white">
					Din medisinoversikt – på dine premisser
				</h2>
				<p className="mx-auto mt-4 max-w-3xl text-(--text-secondary)">
					Hvis du ønsker støtte fra familie, pårørende eller andre du stoler på,
					kan du bruke Profildeling til å gi dem innsyn i utvalgt informasjon.
					Du trenger ikke dele informasjon for å bruke Medisinskapet.
				</p>
				<Link
					href="/for-deg#deling"
					className="mt-5 inline-block text-emerald-300 hover:text-emerald-200"
				>
					Les om profildeling →
				</Link>
			</div>
		</section>
	);
}

function ImportantInformationSection() {
	return (
		<section className="mx-[7vw] py-16 section-dark">
			<div className="mx-auto max-w-(--max-w) px-6">
				<h2 className="text-2xl font-semibold text-white">Viktig å vite</h2>
				<div className="mt-4 space-y-3 text-(--text-secondary)">
					<p>
						Tablaid er et verktøy for oversikt, registrering og støtte til egne
						medisinrutiner. Appen erstatter ikke individuell rådgivning fra lege
						eller apotek. Følg instruksjonene fra helsepersonell, og ikke endre
						dosering eller behandling på grunnlag av registreringer eller
						påminnelser i appen alene.
					</p>
					<p>
						Registreringer og egne notater gjenspeiler opplysningene du selv har
						lagt inn, og utgjør ikke en medisinsk vurdering.
					</p>
				</div>
			</div>
		</section>
	);
}

function FAQSection() {
	return (
		<section className="mx-[7vw] py-16 section-lighter">
			<div className="mx-auto max-w-(--max-w) px-6">
				<h2 className="text-3xl font-semibold text-white">Ofte stilte spørsmål</h2>
				<div className="mt-8 space-y-6">
					<div>
						<h3 className="text-lg font-semibold text-white">Må jeg bruke SmartTag for å bruke Medisinskapet?</h3>
						<p className="mt-2 text-(--text-secondary)">Nei. Du kan registrere medisininntak manuelt i appen.</p>
					</div>
					<div>
						<h3 className="text-lg font-semibold text-white">Kan jeg bruke SmartTag med alle mobiltelefoner?</h3>
						<p className="mt-2 text-(--text-secondary)">SmartTag krever en kompatibel mobiltelefon med støtte for NFC og den aktuelle funksjonen.</p>
					</div>
					<div>
						<h3 className="text-lg font-semibold text-white">Kan jeg registrere at jeg ikke tok en medisin?</h3>
						<p className="mt-2 text-(--text-secondary)">Du kan registrere uteblitt inntak og eventuelt notere årsaken dersom funksjonen er tilgjengelig i appversjonen du bruker.</p>
					</div>
					<div>
						<h3 className="text-lg font-semibold text-white">Må jeg dele medisinoversikten min med andre?</h3>
						<p className="mt-2 text-(--text-secondary)">Nei. Profildeling er frivillig.</p>
					</div>
					<div>
						<h3 className="text-lg font-semibold text-white">Gir Tablaid råd om dosering?</h3>
						<p className="mt-2 text-(--text-secondary)">Nei. Følg doseringsinstruksjonene fra lege eller apotek.</p>
					</div>
					<div>
						<h3 className="text-lg font-semibold text-white">Kan Tablaid erstatte råd fra lege eller apotek?</h3>
						<p className="mt-2 text-(--text-secondary)">Nei. Tablaid er et verktøy for oversikt og registrering, ikke en erstatning for individuell medisinsk rådgivning.</p>
					</div>
					<div>
						<h3 className="text-lg font-semibold text-white">Hvordan finner jeg helserelaterte tilbud?</h3>
						<p className="mt-2 text-(--text-secondary)">
							Gjennom <Link href="/lavterskeltilbud" className="text-emerald-300 hover:text-emerald-200">Lavterskeltilbud</Link> kan du utforske aktiviteter, grupper, kurs og møteplasser.
						</p>
					</div>
				</div>
			</div>
		</section>
	);
}
