import Link from "next/link";

export default function PersonvernPage() {
	return (
		<main className="min-h-screen bg-slate-950 text-slate-50">
			<div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20">
				<h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
					Personvern i Tablaid
				</h1>
				<p className="mt-4 text-sm text-slate-200 sm:text-base">
					Opplysninger om deg og helsen din er personlige. Vi ønsker å gi deg
					tydelig informasjon om hvilke personopplysninger Tablaid behandler,
					hvorfor de behandles, hvem som kan få tilgang til dem, og hvilke
					rettigheter du har.
				</p>
				<p className="mt-4 text-sm text-slate-200 sm:text-base">
					Hvilke opplysninger som behandles, avhenger blant annet av hvilke
					funksjoner du bruker, hvilken informasjon du registrerer, og hvilke
					valg du tar i appen.
				</p>
				<p className="mt-4 text-sm text-slate-200 sm:text-base">
					Personvernerklæringen oppdateres for å samsvare med den faktiske
					behandlingen av personopplysninger i Tablaid-appen og
					organisasjonsplattformen. Denne siden er foreløpig informasjon, ikke
					en fullstendig personvernerklæring.
				</p>
				<p className="mt-4 text-sm text-slate-200 sm:text-base">
					Har du spørsmål om personvern, kan du{" "}
					<Link
						href="/kontakt"
						className="text-emerald-300 hover:text-emerald-200"
					>
						kontakte oss
					</Link>
					.
				</p>
			</div>
		</main>
	);
}
