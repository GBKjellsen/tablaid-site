import Link from "next/link";
import type { ReactNode } from "react";

export default function HomePage() {
	return (
		<>
			<HeroSection />
			<MainFeaturesSection />
			<ControlSection />
			<OrganizationsSection />
			<MedicationAdviceSection />
			<DevelopmentSection />
			<TestProgramSection />
		</>
	);
}

function HeroSection() {
	return (
		<section className="relative mx-[7vw] overflow-hidden section-dark px-6 py-24">
			<div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 bg-emerald-500/20 blur-[120px]" />
			<div className="mx-auto max-w-(--max-w) text-center">
				<h1 className="text-4xl font-bold text-white sm:text-5xl">
					Tablaid – bedre oversikt, mer kontroll og støtte i hverdagen
				</h1>
				<p className="mx-auto mt-6 max-w-3xl text-lg text-(--text-secondary)">
					Tablaid gjør det enklere å holde oversikt over medisinene dine, få
					innsikt i eget funksjonsnivå, involvere mennesker du stoler på og
					oppdage tilbud og aktiviteter som kan støtte egen helse.
				</p>
				<p className="mt-4 text-xl font-semibold text-emerald-400">
					Din helse. Din hverdag. På dine premisser.
				</p>
				<div className="flex flex-col justify-center gap-3 mt-8 sm:flex-row">
					<Link href="/medisinskapet" className="button-primary">
						Se hvordan Medisinskapet fungerer
					</Link>
					<Link href="/lavterskeltilbud" className="button-secondary">
						Utforsk lavterskeltilbud
					</Link>
				</div>
			</div>
		</section>
	);
}

function MainFeaturesSection() {
	return (
		<section className="mx-[7vw] py-20 section-lighter">
			<div className="mx-auto max-w-(--max-w) px-6">
				<div className="grid gap-6">
					<FeatureCard
						title="Medisinskapet – bedre oversikt og enklere medisinrutiner"
						link="/medisinskapet"
						linkLabel="Utforsk Medisinskapet"
					>
						<p>
							Med Medisinskapet får du en samlet oversikt over medisinene dine.
							Bruk påminnelser som støtte i hverdagen, registrer inntak og hold
							oversikt over dosering, beholdning og egne notater.
						</p>
						<h3 className="mt-4 font-semibold text-white">
							SmartTag – en enklere måte å registrere medisininntak på
						</h3>
						<p className="mt-2">
							Med Tablaid SmartTag kan du registrere medisininntak ved å holde
							mobilen inntil en NFC-etikett som er knyttet til én eller flere av
							medisinene dine. Du slipper å lete frem medisinene manuelt i appen,
							noe som gjør det enklere å følge opp egne medisinrutiner. SmartTag
							krever en kompatibel mobiltelefon.
						</p>
					</FeatureCard>
					<FeatureCard
						title="Funksjonskartlegging – bedre innsikt i egen hverdag"
						link="/for-deg"
						linkLabel="Les om funksjonskartlegging"
					>
						<p>
							Endringer i eget funksjonsnivå kan skje gradvis og være
							vanskelige å legge merke til. Med Tablaid kan du gjennom en enkel
							egenkartlegging få en indikasjon på hvordan du mestrer ulike deler
							av hverdagen. Ved å gjenta kartleggingen med jevne mellomrom kan du
							bli mer bevisst på endringer i eget funksjonsnivå.
						</p>
					</FeatureCard>
					<FeatureCard
						title="Profildeling – trygghet for deg og dine nærmeste"
						link="/for-deg#deling"
						linkLabel="Les om profildeling"
					>
						<p>
							Det kan være godt å ha noen som støtter deg i hverdagen. Samtidig
							kan det være utfordrende for pårørende å vite hvordan de best kan
							bidra. Med Tablaid kan du gi familie, pårørende eller andre du
							stoler på, innsyn i utvalgt informasjon. Det kan gjøre det enklere
							å støtte gode medisinrutiner og gi økt trygghet både for deg og dem
							som står deg nær.
						</p>
						<p className="mt-3">
							Deling er frivillig. Du velger selv hvem du deler med, hvilke
							opplysninger du gjør tilgjengelige for hver enkelt, og når du
							ønsker å avslutte delingen.
						</p>
					</FeatureCard>
					<FeatureCard
						title="Lavterskeltilbud – muligheter for helse, fellesskap og mestring"
						link="/lavterskeltilbud"
						linkLabel="Slik fungerer lavterskeltilbud"
					>
						<p>
							Å ta vare på egen helse handler om mer enn medisiner og behandling.
							Tablaid gjør det enklere å oppdage helsefremmende tilbud i
							nærmiljøet ditt, som frisklivstilbud, selvhjelpsgrupper, kurs,
							sosiale møteplasser og aktiviteter i regi av organisasjoner og
							pasientforeninger.
						</p>
						<p className="mt-3">
							Med utgangspunkt i medisinene du registrerer i Medisinskapet, hva
							du bruker dem for, og hvor du bor, kan Tablaid synliggjøre tilbud
							som kan være relevante for deg. Disse vises automatisk under
							«Tilbud for deg» i appen, slik at du kan bli kjent med muligheter
							du ellers kanskje ikke ville ha oppdaget.
						</p>
					</FeatureCard>
				</div>
			</div>
		</section>
	);
}

function FeatureCard({
	title,
	link,
	linkLabel,
	children,
}: {
	title: string;
	link: string;
	linkLabel: string;
	children: ReactNode;
}) {
	return (
		<article className="flex flex-col card">
			<h2 className="text-lg font-semibold text-emerald-300">{title}</h2>
			<div className="mt-3 flex-1 text-(--text-secondary)">{children}</div>
			<Link
				href={link}
				className="inline-block mt-5 text-sm text-emerald-300 hover:text-emerald-200"
			>
				{linkLabel} →
			</Link>
		</article>
	);
}

function ControlSection() {
	return (
		<section className="mx-[7vw] py-20 section-dark">
			<div className="mx-auto max-w-(--max-w) px-6 text-center">
				<h2 className="text-3xl font-semibold text-white">
					Bruk Tablaid på din måte
				</h2>
				<p className="mx-auto mt-4 max-w-3xl text-lg text-(--text-secondary)">
					Behovene dine kan endre seg over tid. Du velger selv hvilke funksjoner
					du ønsker å bruke, og hvem du eventuelt ønsker å involvere.
				</p>
			</div>
		</section>
	);
}

function OrganizationsSection() {
	return (
		<section className="mx-[7vw] py-20 section-lighter">
			<div className="mx-auto max-w-(--max-w) px-6 text-center">
				<h2 className="text-3xl font-semibold text-white">
					For organisasjoner – nå frem til dem som kan ha nytte av deres tilbud
				</h2>
				<p className="mx-auto mt-4 max-w-3xl text-(--text-secondary)">
					Mange kommuner, frivillige organisasjoner og pasientforeninger tilbyr
					aktiviteter, kunnskap og støtte som kan bidra til bedre helse og
					mestring. Tablaid gjør det enklere å synliggjøre disse tilbudene for
					mennesker som kan ha nytte av dem.
				</p>
				<p className="mx-auto mt-3 max-w-3xl text-(--text-secondary)">
					Tilbyr organisasjonen deres helsefremmende aktiviteter eller tjenester?
					Dere kan søke om registrering og gjøre tilbudene tilgjengelige for
					brukerne av Tablaid. Både organisasjoner og tilbud vurderes før
					publisering.
				</p>
				<Link
					href="/organisasjoner"
					className="inline-flex mt-6 button-primary"
				>
					For organisasjoner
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
					Finn praktiske råd om legemiddelbruk, rutiner og spørsmål det kan være
					nyttig å ta opp med lege eller apotek.
				</p>
				<Link
					href="/medisinskapet/legemiddelvett"
					className="inline-block mt-5 text-emerald-300 hover:text-emerald-200"
				>
					Les Legemiddelvett →
				</Link>
			</div>
		</section>
	);
}

function DevelopmentSection() {
	return (
		<section className="px-6 py-20 section-soft">
			<div className="mx-auto max-w-(--max-w) text-center">
				<h2 className="text-3xl font-semibold text-white">
					Tablaid – et verktøy i videre utvikling
				</h2>
				<p className="mx-auto mt-4 max-w-3xl text-lg text-(--text-secondary)">
					Tablaid er et norsk helseteknologiselskap som utvikler digitale
					løsninger med utgangspunkt i menneskers behov i hverdagen.
					Tablaid-appen er vårt første produkt, og vi arbeider kontinuerlig med å
					forbedre og videreutvikle den.
				</p>
				<div className="flex flex-col justify-center gap-3 mt-7 sm:flex-row">
					<Link href="/om" className="button-secondary">
						Les om Tablaid
					</Link>
					<Link href="/investor" className="button-secondary">
						For investorer
					</Link>
				</div>
			</div>
		</section>
	);
}

function TestProgramSection() {
	return (
		<section className="mx-[7vw] py-20 section-dark">
			<div className="mx-auto max-w-(--max-w) px-6 text-center">
				<h2 className="text-3xl font-semibold text-white">
					Bli med og test Tablaid
				</h2>
				<p className="mx-auto mt-4 max-w-3xl text-lg text-(--text-secondary)">
					Vil du bidra til å utvikle Tablaid? Du kan prøve appen i testmiljøet
					og dele erfaringer, feil du oppdager og forslag til forbedringer.
				</p>
				<Link
					href="/om#test-tablaid"
					className="inline-flex mt-6 button-primary"
				>
					Bli med og test Tablaid
				</Link>
			</div>
		</section>
	);
}
