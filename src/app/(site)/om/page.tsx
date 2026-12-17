import Image from "next/image";
import Link from "next/link";

export default function OmPage() {
	return (
		<main>
			<HeroSection />
			<FounderStorySection />
			<DirectionSection />
			<TodaySection />
			<DevelopmentSection />
			<TestProgramSection />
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
					Om Tablaid – for en enklere og mer selvstendig helsehverdag
				</h1>
				<p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-(--text-secondary)">
					Tablaid er et norsk helseteknologiselskap med utspring i klinisk
					erfaring og et ønske om å gjøre det enklere for mennesker å ta en aktiv
					rolle i egen helse. Informasjonen og verktøyene vi trenger for å følge
					opp egen helse, finnes ofte på forskjellige steder. Dette var en viktig
					del av motivasjonen bak utviklingen av Tablaid. Vi utvikler digitale
					løsninger som møter reelle behov i hverdagen, med den enkeltes
					selvbestemmelse som utgangspunkt. Vårt første produkt, Tablaid-appen,
					samler flere beslektede helsebehov i én brukervennlig løsning.
				</p>
			</div>
		</section>
	);
}

function FounderStorySection() {
	return (
		<section className="mx-[7vw] py-20 section-dark">
			<div className="mx-auto max-w-(--max-w) px-6">
				<div className="max-w-3xl mx-auto">
					<h2 className="text-3xl font-semibold text-white">
						Fra et personlig behov til en større visjon
					</h2>
					<h3 className="mt-6 text-xl font-semibold text-emerald-300">
						Gründerhistorien – Gaute Birkeland Kjellsen, grunnlegger av Tablaid
					</h3>
					<blockquote className="mt-6 border-l-2 border-emerald-400 pl-5 text-lg italic text-white">
						«Har jeg egentlig tatt medisinen min i dag, eller husker jeg bare at
						jeg tok den i går?»
					</blockquote>
					<div className="mt-5 space-y-4 text-(--text-secondary)">
						<p>
							Det er et spørsmål jeg selv har stilt meg mange ganger, og som
							jeg tror mange kan kjenne seg igjen i.
						</p>
						<p>
							Jeg har vært sykepleier siden 2005 og anestesisykepleier siden
							2012. Etter mange år i klinisk arbeid og fire og et halvt år med
							salg av medisinsk utstyr bestemte jeg meg i 2022 for å ta steget
							inn i gründertilværelsen.
						</p>
						<p>
							Motivasjonen var også personlig. I 2008 fikk jeg kreft i
							skjoldbruskkjertelen, og siden den gang har jeg vært avhengig av
							å ta stoffskiftemedisin hver eneste dag – resten av livet.
						</p>
						<p>
							Selv med min helsefaglige bakgrunn opplevde jeg hvor vanskelig
							det kunne være å holde oversikt over noe så tilsynelatende enkelt
							som det daglige medisininntaket. Jeg ønsket meg en enkel måte å
							registrere medisininntaket digitalt på, samtidig som jeg kunne
							følge med på egne symptomer og helse.
						</p>
						<p>
							Den første ideen var en mekanisk medisindispenser. Etter hvert så
							jeg imidlertid større muligheter i å tilføre eksisterende
							legemiddelpakninger og tradisjonelle dosetter digital
							funksjonalitet ved hjelp av smarte etiketter, uten å måtte endre
							måten legemidlene oppbevares på. Dette ble utgangspunktet for
							Tablaid SmartTag, og etter hvert et langt bredere konsept for
							egenmestring og forebyggende helse.
						</p>
						<h4 className="pt-4 text-lg font-semibold text-white">
							En gründerreise med oppturer og nedturer
						</h4>
						<p>
							Veien fra idé til produkt har vært alt annet enn rett frem. Å
							finne riktig teknologisk kompetanse, bygge et stabilt
							utviklingsteam og sikre ressurser til videreutvikling har vært
							blant de største utfordringene.
						</p>
						<p>
							Underveis har vi fått verdifull hjelp og veiledning gjennom
							Tinkr, Kjeller Innovasjon, Gründergarasjen og Impact Startup,
							samt økonomisk støtte fra Innovasjon Norge og såkornstøtte
							gjennom Smart Oslo-ordningen. Dette har vært viktige bidrag til
							utviklingen av selskapet og konseptet.
						</p>
						<p>
							Høsten 2025 mistet jeg min daværende eneste utvikler, og for en
							periode var jeg usikker på om prosjektet ville overleve. Gjennom
							Podium og et arbeidsrettet tiltak støttet av NAV fikk vi
							imidlertid muligheten til å bygge opp et nytt utviklingsteam.
						</p>
						<p>
							Til tross for begrensede økonomiske ressurser har et engasjert og
							arbeidsomt team klart å omsette flere års konseptarbeid til en
							funksjonell app og et konsept vi har stor tro på. Det er jeg både
							stolt av og takknemlig for.
						</p>
						<p>
							Nå er vi endelig kommet dit at løsningen er klar for brukertesting
							og pilotering. Vi får møte menneskene vi har utviklet den for,
							lære av deres erfaringer og sammen finne ut hvordan Tablaid kan
							bli enda bedre.
						</p>
						<p>
							Ambisjonen min er at Tablaid skal bli mer enn en hjelp til å
							huske medisinene. Jeg ønsker at vi skal gi mennesker bedre
							forutsetninger for å ta vare på egen helse, bevare selvstendighet
							og involvere sine nærmeste når behovet for støtte oppstår.
						</p>
						<p>
							Jeg håper at det som startet med et lite, personlig
							hverdagsproblem, kan bli en løsning som mange andre får glede og
							nytte av.
						</p>
						<p className="pt-2 font-semibold text-white">
							Gaute Birkeland Kjellsen
							<br />
							Grunnlegger og daglig leder, Tablaid AS
						</p>
					</div>
				</div>
			</div>
		</section>
	);
}

function DirectionSection() {
	return (
		<section className="mx-[7vw] py-16 section-lighter">
			<div className="mx-auto max-w-(--max-w) px-6">
				<h2 className="text-3xl font-semibold text-white">Vår visjon</h2>
				<p className="mt-4 max-w-3xl text-(--text-secondary)">
					Vi ønsker en fremtid der det er enklere for mennesker å ta vare på
					egen helse, opprettholde selvstendighet og oppleve mestring gjennom
					ulike faser av livet. Forebygging, aktivitet, kunnskap og støtte fra
					mennesker vi stoler på, er viktige deler av dette arbeidet. Gjennom
					brukernær helseteknologi ønsker vi å skape verdi for enkeltmennesker
					og deres pårørende, og samtidig bidra til et mer bærekraftig helse- og
					omsorgssamfunn.
				</p>
				<p className="mt-3 max-w-3xl font-semibold text-emerald-300">
					Teknologien skal støtte mennesket – ikke omvendt.
				</p>
			</div>
		</section>
	);
}

function TodaySection() {
	return (
		<section className="mx-[7vw] py-16 section-dark">
			<div className="mx-auto max-w-(--max-w) px-6">
				<h2 className="text-3xl font-semibold text-white">
					Vårt første produkt – Tablaid-appen
				</h2>
				<div className="mt-8 grid gap-6 sm:grid-cols-2">
					<article className="card">
						<h3 className="text-lg font-semibold text-emerald-300">Medisinskapet</h3>
						<p className="mt-3 text-(--text-secondary)">
							Oversikt over egne medisiner, påminnelser og støtte til gode
							medisinrutiner. Tablaid SmartTag gjør det enklere å registrere
							medisininntak ved hjelp av NFC-teknologi.
						</p>
						<Link href="/medisinskapet" className="mt-5 inline-block text-emerald-300 hover:text-emerald-200">
							Les om Medisinskapet →
						</Link>
					</article>
					<article className="card">
						<h3 className="text-lg font-semibold text-emerald-300">
							Funksjonskartlegging
						</h3>
						<p className="mt-3 text-(--text-secondary)">
							Egenkartlegging som gir brukeren en indikasjon på eget
							funksjonsnivå og mulighet til å bli mer bevisst på endringer over
							tid.
						</p>
						<Link href="/for-deg#funksjonskartlegging" className="mt-5 inline-block text-emerald-300 hover:text-emerald-200">
							Les om funksjonskartlegging →
						</Link>
					</article>
					<article className="card">
						<h3 className="text-lg font-semibold text-emerald-300">
							Profildeling
						</h3>
						<p className="mt-3 text-(--text-secondary)">
							Frivillig deling av utvalgt informasjon, som gjør det mulig å
							involvere pårørende eller andre mennesker du stoler på.
						</p>
						<Link href="/for-deg#profildeling" className="mt-5 inline-block text-emerald-300 hover:text-emerald-200">
							Les om profildeling →
						</Link>
					</article>
					<article className="card">
						<h3 className="text-lg font-semibold text-emerald-300">Lavterskeltilbud</h3>
						<p className="mt-3 text-(--text-secondary)">
							Persontilpasset formidling av brukernære helsefremmende
							aktiviteter og tilbud, basert på registrert medisininformasjon og
							geografisk relevans.
						</p>
						<Link href="/lavterskeltilbud" className="mt-5 inline-block text-emerald-300 hover:text-emerald-200">
							Utforsk lavterskeltilbud →
						</Link>
					</article>
				</div>
			</div>
		</section>
	);
}

function DevelopmentSection() {
	return (
		<section className="mx-[7vw] py-16 section-lighter">
			<div className="mx-auto max-w-(--max-w) px-6">
				<h2 className="text-3xl font-semibold text-white">
					Et selskap og et produkt i videreutvikling
				</h2>
				<p className="mt-4 max-w-3xl text-(--text-secondary)">
					Tablaid har utviklet en funksjonell app for både Android og iOS. Vi
					arbeider kontinuerlig med å forbedre brukeropplevelsen, videreutvikle
					funksjonaliteten og styrke sammenhengen mellom de ulike funksjonene.
					Vi ønsker blant annet å gi brukerne flere verktøy for å følge med på
					egen helse og funksjon over tid. Brukernes erfaringer og behov står
					sentralt i dette arbeidet.
				</p>
				<p className="mt-3 max-w-3xl text-(--text-secondary)">
					Parallelt utforsker vi hvordan teknologien og kompetansen vi har
					utviklet, kan benyttes i nye løsninger innen helse- og
					omsorgssektoren.
				</p>
			</div>
		</section>
	);
}

function TestProgramSection() {
	return (
		<section id="test-tablaid" className="mx-[7vw] scroll-mt-24 py-20 section-dark">
			<div className="mx-auto max-w-(--max-w) px-6">
				<h2 className="text-3xl font-semibold text-white">Bli med og test Tablaid</h2>
				<p className="mt-4 max-w-3xl text-(--text-secondary)">
					Vil du bidra til å utvikle Tablaid? Du kan prøve Tablaid i testmiljøet
					og dele erfaringer med hvordan appen fungerer for deg.
				</p>
				<p className="mt-4 text-(--text-secondary)">
					Vi ønsker blant annet tilbakemeldinger på:
				</p>
				<ul className="mt-3 list-inside list-disc space-y-2 text-(--text-secondary)">
					<li>Hvordan du opplever brukervennligheten.</li>
					<li>Hvordan funksjonene fungerer i hverdagen.</li>
					<li>Hvilke funksjoner som gir deg størst verdi.</li>
					<li>Feil eller problemer du oppdager.</li>
					<li>Behov eller utfordringer du opplever at Tablaid foreløpig ikke dekker.</li>
					<li>Forslag til forbedringer og nye funksjoner.</li>
				</ul>
				<p className="mt-4 max-w-3xl text-(--text-secondary)">
					Du trenger ikke ha teknisk erfaring for å bidra. Dine opplevelser som
					bruker er verdifulle for oss.
				</p>

				<h3 className="mt-10 text-2xl font-semibold text-white">
					Slik kommer du i gang som tester
				</h3>
				<p className="mt-4 max-w-3xl text-(--text-secondary)">
					Velg plattformen som passer til mobiltelefonen din, og følg
					instruksjonene for å installere testversjonen av Tablaid. Ta kontakt
					med oss dersom du trenger hjelp til å komme i gang med testversjonen.
				</p>
				<div className="mt-6 grid gap-6 sm:grid-cols-2">
					<a
						href="https://appdistribution.firebase.dev/i/03c4d0d4e6e75a2a"
						target="_blank"
						rel="noopener noreferrer"
						className="card block text-emerald-300 hover:text-emerald-200"
					>
						<span className="text-lg font-semibold">Android</span>
						<Image
							src="/QR-codes/qrcode_appdistribution.firebase.google.com.png"
							alt="QR-kode for Android-testversjonen"
							width={240}
							height={240}
							className="mx-auto mt-4 h-auto w-60 rounded bg-white p-2"
						/>
						<span className="mt-2 block">Åpne Android-testversjonen →</span>
					</a>
					<a
						href="https://testflight.apple.com/join/yJstgGCK"
						target="_blank"
						rel="noopener noreferrer"
						className="card block text-emerald-300 hover:text-emerald-200"
					>
						<span className="text-lg font-semibold">iPhone / iOS</span>
						<Image
							src="/QR-codes/qrcode_testflight.apple.com.png"
							alt="QR-kode for iPhone-testversjonen"
							width={240}
							height={240}
							className="mx-auto mt-4 h-auto w-60 rounded bg-white p-2"
						/>
						<span className="mt-2 block">Åpne testversjonen for iPhone →</span>
					</a>
				</div>
				<Link href="/kontakt" className="mt-6 inline-flex button-secondary">
					Kontakt oss om testing
				</Link>

				<h3 className="mt-10 text-2xl font-semibold text-white">
					Viktig informasjon om testmiljøet
				</h3>
				<p className="mt-4 max-w-3xl text-(--text-secondary)">
					Testversjonen brukes til utprøving og videreutvikling av Tablaid.
					Funksjoner kan bli endret, og opplysninger som registreres i
					testmiljøet, kan bli slettet eller tilbakestilt som en del av
					utviklingsarbeidet.
				</p>
				<p className="mt-3 max-w-3xl text-(--text-secondary)">
					Ikke bruk testversjonen som din eneste oversikt over viktige
					medisinopplysninger eller som eneste støtte for nødvendige
					medisinrutiner.
				</p>
				<p className="mt-3 max-w-3xl text-(--text-secondary)">
					Før du tar i bruk testversjonen, bør du gjøre deg kjent med
					informasjonen om hvordan personopplysninger og helseopplysninger
					håndteres i testmiljøet.
				</p>

				<h3 className="mt-10 text-2xl font-semibold text-white">
					Del erfaringene dine med oss
				</h3>
				<p className="mt-4 max-w-3xl text-(--text-secondary)">
					Du kan gi tilbakemeldinger direkte gjennom appen. Du finner
					tilbakemeldingsfunksjonen under «Profil». Takk for at du bidrar til å
					gjøre Tablaid bedre.
				</p>
				<p className="mt-3 max-w-3xl text-(--text-secondary)">
					Hvis du ikke får benyttet funksjonen i appen, kan du kontakte oss via{" "}
					<Link href="/kontakt" className="text-emerald-300 hover:text-emerald-200">
						kontaktsiden
					</Link>
					.
				</p>
			</div>
		</section>
	);
}

function TeamSection() {
	return (
		<section id="team" className="mx-[7vw] py-16 section-lighter">
			<div className="mx-auto max-w-(--max-w) px-6">
				<h2 className="text-3xl font-semibold text-white">
					Menneskene bak Tablaid
				</h2>
				<p className="mt-4 max-w-3xl text-(--text-secondary)">
					Bak Tablaid står et team som kombinerer helsefaglig erfaring med
					kompetanse innen teknologi, produktutvikling og kommersialisering. Vi
					har et felles engasjement for å utvikle løsninger som er nyttige og
					enkle å bruke i hverdagen.
				</p>
				<p className="mt-3 max-w-3xl text-(--text-secondary)">
					Bli kjent med menneskene som arbeider med å videreutvikle Tablaid.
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
		<section id="kontakt" className="px-6 py-20 section-soft">
			<div className="mx-auto max-w-(--max-w) text-center">
				<h2 className="text-3xl font-semibold text-white">
					Samarbeid og henvendelser
				</h2>
				<p className="mx-auto mt-4 max-w-3xl text-(--text-secondary)">
					Vi ønsker dialog med brukere, pårørende, kommuner, organisasjoner,
					helseaktører og andre som deler vår interesse for brukernær
					helseteknologi. Har du innspill, spørsmål eller ideer til samarbeid?
					Vi hører gjerne fra deg.
				</p>
				<div className="flex flex-col justify-center gap-3 mt-7 sm:flex-row">
					<Link href="/kontakt" className="button-primary">
						Kontakt oss
					</Link>
					<Link href="/investor" className="button-secondary">
						For investorer
					</Link>
				</div>
			</div>
		</section>
	);
}
