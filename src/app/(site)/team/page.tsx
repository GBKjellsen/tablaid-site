import Link from "next/link";

export default function TeamPage() {
	return (
		<main>
			<section className="section-dark mx-[7vw] px-6 py-20 sm:py-24">
				<div className="mx-auto max-w-(--max-w) text-center">
					<h1 className="text-4xl font-bold text-white sm:text-5xl">
						Menneskene bak Tablaid
					</h1>
					<p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-(--text-secondary)">
						Bak Tablaid står et team som kombinerer helsefaglig erfaring med
						kompetanse innen teknologi, produktutvikling og kommersialisering.
						Her presenterer vi menneskene som står bak selskapet, deres
						kompetanse og roller i utviklingen av Tablaid.
					</p>
				</div>
			</section>

			<section className="mx-[7vw] py-16 section-lighter">
				<div className="mx-auto max-w-(--max-w) px-6">
					<h2 className="text-3xl font-semibold text-white">Teamet</h2>
					<p className="mt-4 max-w-3xl text-(--text-secondary)">
						Informasjon om teammedlemmenes navn, roller og bakgrunn publiseres
						når detaljene er bekreftet.
					</p>
				</div>
			</section>

			<section className="mx-[7vw] py-16 section-dark">
				<div className="mx-auto max-w-(--max-w) px-6">
					<h2 className="text-3xl font-semibold text-white">Styret</h2>
					<p className="mt-4 max-w-3xl text-(--text-secondary)">
						Styremedlemmer presenteres når styreverv og relevant bakgrunn er
						bekreftet.
					</p>
				</div>
			</section>

			<section className="mx-[7vw] py-16 section-lighter">
				<div className="mx-auto max-w-(--max-w) px-6">
					<h2 className="text-3xl font-semibold text-white">Samarbeid</h2>
					<p className="mt-4 max-w-3xl text-(--text-secondary)">
						Samarbeidspartnere omtales når de har bekreftet at samarbeidet kan
						omtales offentlig, med en korrekt beskrivelse av samarbeidet.
					</p>
				</div>
			</section>

			<section className="px-6 py-20 section-soft">
				<div className="mx-auto max-w-(--max-w) text-center">
					<Link href="/kontakt" className="button-primary">
						Kontakt oss
					</Link>
				</div>
			</section>
		</main>
	);
}
