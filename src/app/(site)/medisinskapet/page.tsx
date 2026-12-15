import Image from "next/image";
import Link from "next/link";

const features = [
	{
		title: "Samle medisinene dine på ett sted",
		text: "Få en samlet oversikt over medisinene du har registrert, med informasjon om dosering, inntak og beholdning.",
		layoutClass: "sm:col-start-1 sm:row-start-1",
	},
	{
		title: "Få støtte til å huske medisinene dine",
		text: "Bruk påminnelser som støtte for dine daglige medisinrutiner.",
		layoutClass: "sm:col-start-2 sm:row-start-1",
	},
	{
		title: "Registrer medisininntak og følg egne rutiner",
		text: "Registrer når du tar medisinene dine, og følg med på tidligere registreringer i kalenderen. Du kan også registrere dersom du ikke har tatt en medisin. Her får du oversikt over registrert medisininntak og egne notater, samt historikk over når du begynte å bruke en medisin og hvor lenge du har brukt den. Over tid kan dette gi deg bedre innsikt i egne medisinvaner og gjøre det lettere å oppdage utfordringer med å følge medisinrutinene dine.",
		layoutClass: "sm:col-span-2 sm:col-start-1 sm:row-start-2",
	},
	{
		title: "Hold oversikt over beholdningen",
		text: "Følg med på hvor mye du har igjen. Påminnelser om etterfylling kan gjøre det enklere å planlegge før du går tom.",
		layoutClass: "sm:col-start-1 sm:row-start-3",
	},
	{
		title: "Finn og legg til medisiner",
		text: "Legg enkelt til medisinene dine ved å søke i legemiddeldatabasen eller skanne en støttet kode på legemiddelpakningen. Tablaid benytter legemiddelinformasjon fra FEST (Forskrivnings- og ekspedisjonsstøtte), som leveres av Direktoratet for medisinske produkter (DMP).",
		layoutClass: "sm:col-start-2 sm:row-span-2 sm:row-start-3",
	},
	{
		title: "Legg til egne notater",
		text: "Noter spørsmål, endringer eller opplevde bivirkninger du ønsker å huske eller ta opp med lege eller apotek.",
		layoutClass: "sm:col-start-1 sm:row-start-4",
	},
];

const steps = [
	{
		title: "Legg til medisinene dine",
		text: "Søk i legemiddeldatabasen eller skann en støttet kode på legemiddelpakningen.",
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
		text: "Registrer medisininntak manuelt eller ved hjelp av SmartTag. Følg med på tidligere registreringer i kalenderen og legg til egne notater ved behov.",
	},
];

export default function MedisinskapetPage() {
	return (
		<main>
			<HeroSection />
			<FeaturesSection />
			<SmartTagSection />
			<GettingStartedSection />
			<OffersDiscoverySection />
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
				<div className="mt-8 grid gap-6 sm:grid-cols-2">
					{features.map((feature) => (
						<article
							key={feature.title}
							className={`card ${feature.layoutClass}`}
						>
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
						Tablaid SmartTag – registrer medisininntak med ett enkelt tapp
					</h2>
					<p className="mt-4 max-w-3xl text-(--text-secondary)">
						Det skal være enkelt å registrere at du har tatt medisinene dine.
					</p>
					<p className="mt-3 max-w-3xl text-(--text-secondary)">
						En Tablaid SmartTag er en liten, rund, selvklebende etikett med
						innebygd NFC-teknologi. Du kan feste den på en legemiddelpakning, en
						dosett eller et annet egnet sted der du oppbevarer medisinene dine.
					</p>
					<p className="mt-3 max-w-3xl text-(--text-secondary)">
						I appen kan du knytte én eller flere medisiner til samme SmartTag.
						Når etiketten er registrert og medisinene er tilknyttet, kan du
						registrere medisininntak ved å holde mobiltelefonen inntil
						etiketten. Du slipper dermed å lete frem medisinene manuelt i appen.
					</p>
					<p className="mt-3 max-w-3xl text-(--text-secondary)">
						SmartTag er et alternativ til manuell registrering og krever en
						kompatibel mobiltelefon med NFC. Funksjonen kan brukes på både
						Android og iOS.
					</p>
					<p className="mt-3 max-w-3xl text-(--text-secondary)">
						Medisinskapet gir deg oversikten. SmartTag gjør det enklere å bruke
						den i hverdagen.
					</p>
					<div className="mt-8">
						<h3 className="text-xl font-semibold text-white">
							Slik tar du i bruk SmartTag
						</h3>
						<ol className="mt-4 grid gap-3 sm:grid-cols-2">
							<li className="card">
								<p className="text-sm font-semibold text-emerald-300">
									Steg 1
								</p>
								<p className="mt-2 text-(--text-secondary)">
									Registrer SmartTag-etiketten i Tablaid-appen.
								</p>
							</li>
							<li className="card">
								<p className="text-sm font-semibold text-emerald-300">
									Steg 2
								</p>
								<p className="mt-2 text-(--text-secondary)">
									Knytt én eller flere medisiner fra Medisinskapet til etiketten.
								</p>
							</li>
							<li className="card">
								<p className="text-sm font-semibold text-emerald-300">
									Steg 3
								</p>
								<p className="mt-2 text-(--text-secondary)">
									Plasser etiketten på et egnet sted der du oppbevarer
									medisinene.
								</p>
							</li>
							<li className="card">
								<p className="text-sm font-semibold text-emerald-300">
									Steg 4
								</p>
								<p className="mt-2 text-(--text-secondary)">
									Hold mobilen inntil etiketten når du skal registrere
									medisininntaket.
								</p>
							</li>
						</ol>
					</div>
					<div className="mt-6 flex flex-col gap-3 sm:flex-row">
						<Link href="/smarttag" className="button-primary">
							Les mer om SmartTag
						</Link>
						<Link href="/smarttag/order" className="button-secondary">
							Bestill Tablaid SmartTag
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

function OffersDiscoverySection() {
	return (
		<section className="mx-[7vw] py-16 section-lighter">
			<div className="mx-auto max-w-(--max-w) px-6">
				<h2 className="text-3xl font-semibold text-white">
					Fra medisinoversikt til helsefremmende muligheter
				</h2>
				<p className="mt-4 max-w-3xl text-(--text-secondary)">
					Medisinene du registrerer i Medisinskapet, kan også hjelpe deg med å
					oppdage helsefremmende tilbud. Med utgangspunkt i medisinenes
					bruksområder og hvor du bor, viser Tablaid automatisk forslag til
					relevante tilbud under «Tilbud for deg» i appen.
				</p>
				<Link
					href="/lavterskeltilbud"
					className="mt-5 inline-block text-emerald-300 hover:text-emerald-200"
				>
					Les mer om lavterskeltilbud →
				</Link>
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
						lagt inn. Registrert medisininntak, enten manuelt eller med SmartTag,
						er ikke en uavhengig bekreftelse på at medisinen er tatt.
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
						<h3 className="text-lg font-semibold text-white">
							Må jeg bruke SmartTag for å bruke Medisinskapet?
						</h3>
						<p className="mt-2 text-(--text-secondary)">
							Nei. Du kan registrere medisininntak manuelt i appen.
						</p>
					</div>
					<div>
						<h3 className="text-lg font-semibold text-white">
							Kan jeg bruke SmartTag med alle mobiltelefoner?
						</h3>
						<p className="mt-2 text-(--text-secondary)">
							SmartTag kan brukes med kompatible Android-telefoner og iPhone med
							støtte for NFC.
						</p>
					</div>
					<div>
						<h3 className="text-lg font-semibold text-white">
							Kan jeg knytte flere medisiner til samme SmartTag?
						</h3>
						<p className="mt-2 text-(--text-secondary)">
							Ja. Du kan knytte én eller flere medisiner fra Medisinskapet til
							samme etikett.
						</p>
					</div>
					<div>
						<h3 className="text-lg font-semibold text-white">
							Kan jeg registrere at jeg ikke tok en medisin?
						</h3>
						<p className="mt-2 text-(--text-secondary)">
							Ja. Du kan registrere uteblitt medisininntak i appen.
						</p>
					</div>
					<div>
						<h3 className="text-lg font-semibold text-white">
							Må jeg dele medisinoversikten min med andre?
						</h3>
						<p className="mt-2 text-(--text-secondary)">
							Nei. Profildeling er frivillig.
						</p>
					</div>
					<div>
						<h3 className="text-lg font-semibold text-white">
							Gir Tablaid medisinske råd eller anbefalinger om dosering?
						</h3>
						<p className="mt-2 text-(--text-secondary)">
							Nei. Følg instruksjonene fra lege eller apotek.
						</p>
					</div>
					<div>
						<h3 className="text-lg font-semibold text-white">
							Hvordan finner jeg helserelaterte tilbud?
						</h3>
						<p className="mt-2 text-(--text-secondary)">
							Tablaid viser forslag til relevante tilbud under «Tilbud for deg»,
							med utgangspunkt i blant annet medisinene du har registrert i
							Medisinskapet.
						</p>
					</div>
				</div>
			</div>
		</section>
	);
}
