export default function TidligTilgangPage() {
	return (
		<main>
			<section className="section-dark mx-[7vw] px-6 py-20 sm:py-24">
				<div className="mx-auto max-w-(--max-w) text-center">
					<h1 className="text-4xl font-bold text-white sm:text-5xl">
						Få beskjed når Tablaid åpnes for bruk
					</h1>
					<p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-(--text-secondary)">
						Meld din interesse, så gir vi beskjed når tidlig tilgang blir
						tilgjengelig. Det er ingen forpliktelser.
					</p>
				</div>
			</section>

			<section className="mx-[7vw] py-16 section-lighter">
				<div className="mx-auto max-w-xl px-6">
					<form
						action="https://formspree.io/f/mpwvkqva"
						method="POST"
						className="card grid gap-5"
					>
						<div>
							<label className="input-label" htmlFor="early-access-name">
								Navn
							</label>
							<input
								id="early-access-name"
								name="navn"
								autoComplete="name"
								className="input"
							/>
						</div>

						<div>
							<label className="input-label" htmlFor="early-access-email">
								E-post
							</label>
							<input
								id="early-access-email"
								name="epost"
								type="email"
								autoComplete="email"
								required
								className="input"
							/>
						</div>

						<input
							type="hidden"
							name="kilde"
							value="Tidlig tilgang"
						/>

						<div>
							<label className="input-label" htmlFor="early-access-role">
								Rolle (valgfritt)
							</label>
							<select
								id="early-access-role"
								name="rolle"
								defaultValue=""
								className="input"
							>
								<option value="">Velg (valgfritt)</option>
								<option value="personlig_bruk">Personlig bruk</option>
								<option value="parorende">Pårørende</option>
								<option value="begge">Personlig bruk og som pårørende</option>
								<option value="annet">Annet / usikker</option>
							</select>
						</div>

						<button type="submit" className="button-primary mt-2">
							Meld interesse
						</button>
					</form>
				</div>
			</section>
		</main>
	);
}
