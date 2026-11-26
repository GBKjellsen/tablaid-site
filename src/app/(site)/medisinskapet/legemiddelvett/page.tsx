import Link from "next/link";
import MedicationPrincipleCard from "@/components/medication/MedicationPrincipleCard";
// TODO: Load the approved recommendations and sources from Supabase when reconnected.
import { medicationPrinciples } from "@/data/medicationPrinciples";

export default function LegemiddelvettPage() {
	return (
		<main>
			<section className="section-dark mx-[7vw] px-6 py-20 sm:py-24">
				<div className="mx-auto max-w-(--max-w) text-center">
					<h1 className="text-4xl font-bold text-white sm:text-5xl">
						Legemiddelvett – kunnskap for tryggere legemiddelrutiner
					</h1>
					<p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-(--text-secondary)">
						God kunnskap om egne medisiner og gode vaner i hverdagen kan bidra
						til tryggere legemiddelbruk. Legemiddelvett samler praktiske råd som
						kan hjelpe deg med å holde oversikt og bli mer bevisst på hva du bør
						være oppmerksom på når du bruker medisiner.
					</p>
					<p className="mx-auto mt-4 max-w-3xl text-(--text-secondary)">
						Rådene er generell informasjon og erstatter ikke individuell
						veiledning fra lege eller apotek eller informasjonen som følger med
						det enkelte legemidlet.
					</p>
				</div>
			</section>

			<section className="mx-[7vw] py-16 section-lighter">
				<div className="mx-auto max-w-(--max-w) px-6">
					<h2 className="mb-8 text-3xl font-semibold text-white">
						Våre tolv Legemiddelvett-regler
					</h2>
					<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
						{medicationPrinciples.map((principle) => (
							<MedicationPrincipleCard
								key={principle.id}
								principle={principle}
							/>
						))}
					</div>
					<p className="mt-8 text-sm text-slate-400">
						Rådene, kildene og formuleringene gjennomgås og oppdateres.
					</p>
				</div>
			</section>

			<section className="px-6 py-20 section-soft">
				<div className="mx-auto max-w-(--max-w) text-center">
					<h2 className="text-3xl font-semibold text-white">
						Fra kunnskap til gode vaner i hverdagen
					</h2>
					<p className="max-w-3xl mx-auto mt-4 text-(--text-secondary)">
						Medisinskapet kan hjelpe deg med å holde oversikt over medisiner,
						registrert dosering, inntak, beholdning og egne notater. Påminnelser
						og SmartTag kan gjøre det enklere å følge opp egne medisinrutiner.
					</p>
					<Link
						href="/medisinskapet"
						className="inline-flex button-primary mt-7"
					>
						Utforsk Medisinskapet
					</Link>
				</div>
			</section>

			<section className="mx-[7vw] py-16 section-dark">
				<div className="mx-auto max-w-(--max-w) px-6">
					<h2 className="text-3xl font-semibold text-white">
						Om rådene i Legemiddelvett
					</h2>
					<p className="mt-4 max-w-3xl text-(--text-secondary)">
						Har du spørsmål om egen medisinbruk, bør du kontakte lege eller
						apotek.
					</p>
				</div>
			</section>
		</main>
	);
}
