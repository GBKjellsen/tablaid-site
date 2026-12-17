"use client";

import Image from "next/image";
import Link from "next/link";

export default function SmartTagPage() {
	return (
		<main className="text-white bg-transparent">
			{/* ---------------------------------------------- */}
			{/* HERO */}
			{/* ---------------------------------------------- */}
			<section className="relative pb-20 overflow-hidden pt-28">
				{/* Glow */}
				<div
					className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 
                        bg-emerald-500/20 blur-[120px]"
				/>

				<div className="mx-auto max-w-(--max-w) px-6 lg:px-20 text-center">
					<h1 className="text-4xl font-bold leading-tight">
						Bestill SmartTags
					</h1>

					<p className="max-w-2xl mx-auto mt-4 text-lg leading-relaxed text-slate-300">
						Med Tablaid SmartTag kan du registrere medisininntak ved å holde en
						kompatibel mobiltelefon inntil en NFC-etikett som er knyttet til én
						eller flere av medisinene dine. Du slipper å lete frem medisinene
						manuelt i appen.
					</p>
				</div>
			</section>

			{/* ---------------------------------------------- */}
			{/* PRODUKTKORT */}
			{/* ---------------------------------------------- */}
			<section className="px-6 pb-24">
				<div
					className="max-w-xl p-6 mx-auto border shadow-lg bg-slate-900/60 border-slate-800 rounded-2xl"
				>
					{/* Produktbilde */}
					<div className="flex justify-center w-full mb-6">
						<Image
							src="/SmartTag.png"
							alt="Tablaid SmartTag"
							width={260}
							height={260}
							className="object-contain rounded-xl"
						/>
					</div>

					{/* Tittel */}
					<h2 className="mb-3 text-2xl font-semibold text-center text-white">
						SmartTag – 4-pakning
					</h2>

					{/* Beskrivelse */}
					<p className="mb-6 text-sm leading-relaxed text-center text-slate-300">
						En alternativ måte å registrere medisininntak i Medisinskapet på.
					</p>

					{/* CTA – Stripe */}
					<div className="flex justify-center">
						<Link
							href="https://buy.stripe.com/6oU28seo83w263G3gBdEs01"
							target="_blank"
							className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold transition-all rounded-full bg-emerald-500 text-slate-900 hover:bg-emerald-400"
						>
							Bestill SmartTags →
						</Link>
					</div>

					{/* Undertekst */}
					<p className="mt-3 text-xs text-center text-slate-400">
						Betaling skjer sikkert via Stripe.
					</p>
				</div>
			</section>
			{/* ---------------------------------------------- */}
			{/* HVORFOR SMARTTAGS – VERDISEKSJON */}
			{/* ---------------------------------------------- */}

			<section className="px-6 pb-32">
				<div className="max-w-3xl mx-auto text-center">
					<h2 className="mb-4 text-2xl font-semibold text-white">
						Hvorfor SmartTags?
					</h2>

					<p className="max-w-2xl mx-auto text-sm leading-relaxed text-slate-300">
						SmartTag er en snarvei til registrering av medisininntak i
						Medisinskapet. Funksjonen krever en kompatibel mobiltelefon med
						NFC-støtte og en NFC-etikett.
					</p>

					<div className="grid gap-6 mt-10 sm:grid-cols-2">
						{/* Kort 1 */}
						<div className="p-6 text-left border bg-slate-900/60 border-slate-800 rounded-xl">
							<h3 className="mb-2 text-sm font-semibold text-emerald-300">
								Smartifiser medisinemballasjen
							</h3>
							<p className="text-sm leading-relaxed text-slate-300">
								Med SmartTag kan du bruke NFC-etiketten som snarvei til å
								registrere medisininntak, uten å lete frem medisinene manuelt i
								appen.
							</p>
						</div>

						{/* Kort 2 */}
						<div className="p-6 text-left border bg-slate-900/60 border-slate-800 rounded-xl">
							<h3 className="mb-2 text-sm font-semibold text-emerald-300">
								Deling på dine premisser
							</h3>
							<p className="text-sm leading-relaxed text-slate-300">
								Med Profildeling kan du velge om du ønsker å gi noen du stoler
								på innsyn i utvalgt informasjon. Du bestemmer hvem du deler med.
							</p>
						</div>

						{/* Kort 3 */}
						<div className="p-6 text-left border bg-slate-900/60 border-slate-800 rounded-xl sm:col-span-2">
							<h3 className="mb-2 text-sm font-semibold text-emerald-300">
								Registrering som støtte i hverdagen
							</h3>
							<p className="text-sm leading-relaxed text-slate-300">
								Registreringer kan hjelpe deg med å følge med på egne
								medisinrutiner. En registrering er ikke en uavhengig bekreftelse
								på at medisinen er tatt, og erstatter ikke råd fra lege eller
								apotek.
							</p>
						</div>
					</div>
				</div>
			</section>
		</main>
	);
}
