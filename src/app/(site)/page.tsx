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
					Tablaid gjør det enklere å holde oversikt over medisinene dine, dele
					informasjon med mennesker du stoler på og finne aktiviteter og tilbud
					som kan støtte egen helse.
				</p>
				<p className="mt-4 font-semibold text-emerald-400">
					Tre funksjoner. Én app. På dine premisser.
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
							SmartTag – en enklere måte å registrere inntak på
						</h3>
						<p className="mt-2">
							Med Tablaid SmartTag kan du registrere medisininntak ved å holde
							en kompatibel mobiltelefon mot en NFC-brikke, uten å måtte lete
							frem det aktuelle legemidlet manuelt i appen.
						</p>
					</FeatureCard>
					<FeatureCard
						title="Profildeling – støtte fra mennesker du stoler på"
						link="/for-deg#deling"
						linkLabel="Les om deling"
					>
						<p>
							Med Tablaid kan du gi familie, pårørende eller andre du har tillit
							til, innsyn i utvalgt informasjon. Det kan gjøre det enklere for
							dem å støtte deg i hverdagen og gi trygghet både for deg og dem
							som står deg nær.
						</p>
						<p className="mt-3">
							Deling er frivillig. Du velger hvem du deler med, hva du deler
							innenfor appens delingsmuligheter, og når du vil avslutte
							delingen.
						</p>
					</FeatureCard>
					<FeatureCard
						title="Lavterskeltilbud – muligheter for helse, fellesskap og mestring"
						link="/lavterskeltilbud"
						linkLabel="Slik fungerer lavterskeltilbud"
					>
						<p>
							Finn grupper, kurs, møteplasser og aktiviteter som kan hjelpe deg
							med å ta vare på helsen, utvikle ferdigheter eller gjenvinne
							funksjon. På sikt ønsker vi å knytte medisinenes bruksområder til
							relevante helsefremmende tilbud.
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
					Bruk Medisinskapet til å holde oversikt over egne legemidler, velg om
					du vil dele profilen din med noen du stoler på, og utforsk
					lavterskeltilbud når du ønsker det. Du velger selv hvilke funksjoner
					du vil bruke.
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
					For organisasjoner – gjør gode tilbud lettere å finne
				</h2>
				<p className="mx-auto mt-4 max-w-3xl text-(--text-secondary)">
					Tilbyr organisasjonen deres aktiviteter, informasjon eller støtte med
					helserelatert relevans? Dere kan søke om registrering og sende inn
					tilbud som kan bli synlige for brukerne. Både organisasjoner og tilbud
					vurderes før publisering.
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
					Vi arbeider med å forbedre Tablaid og ønsker å utvikle enkle verktøy
					som gjør det lettere å følge med på egen helse og funksjon over tid.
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
