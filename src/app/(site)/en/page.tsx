import Link from "next/link";

export default function EnglishPage() {
	return (
		<main>
			<section className="section-dark mx-[7vw] px-6 py-20 sm:py-24">
				<div className="mx-auto max-w-(--max-w) text-center">
					<h1 className="text-4xl font-bold text-white sm:text-5xl">
						Tablaid – Technology for a healthier and more independent everyday
						life
					</h1>
					<p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-(--text-secondary)">
						Tablaid is a Norwegian health technology company founded on clinical
						experience and a desire to help people take a more active role in
						their own health. We develop accessible digital solutions that
						support self-management, independence and preventive health, while
						making it easier for people to involve those they trust.
					</p>
					<p className="mx-auto mt-4 max-w-3xl text-(--text-secondary)">
						Our first product, the Tablaid app, brings several related aspects
						of everyday health management together in one solution.
					</p>
				</div>
			</section>

			<section className="mx-[7vw] py-16 section-lighter">
				<div className="mx-auto max-w-(--max-w) px-6">
					<h2 className="text-3xl font-semibold text-white">Our vision</h2>
					<p className="mt-4 max-w-3xl text-(--text-secondary)">
						We envision a future where people are better equipped to manage
						their own health, maintain independence and receive support when
						needed. Through user-centred health technology, we aim to create
						value for individuals and their families while contributing to a
						more sustainable health and care system.
					</p>
					<p className="mt-3 font-semibold text-emerald-300">
						Technology should serve people – not the other way around.
					</p>
				</div>
			</section>

			<section className="mx-[7vw] py-20 section-dark">
				<div className="mx-auto max-w-(--max-w) px-6">
					<h2 className="text-3xl font-semibold text-white">
						The Tablaid app
					</h2>
					<div className="mt-8 grid gap-6 sm:grid-cols-2">
						<article className="card">
							<h3 className="text-lg font-semibold text-emerald-300">
								Medication management
							</h3>
							<p className="mt-3 text-(--text-secondary)">
								The app provides a personal medication overview with reminders,
								intake records, tracking of remaining medication supplies and
								personal notes. A calendar-based history helps users review
								previous intake records and gain insight into their medication
								routines over time. Users can also record missed medication
								intake.
							</p>
							<p className="mt-3 text-(--text-secondary)">
								Tablaid uses medication information from FEST, provided by the
								Norwegian Medical Products Agency (DMP).
							</p>
						</article>
						<article className="card">
							<h3 className="text-lg font-semibold text-emerald-300">
								Tablaid SmartTag
							</h3>
							<p className="mt-3 text-(--text-secondary)">
								A Tablaid SmartTag is a small, round, self-adhesive sticker
								with built-in NFC technology. It can be attached to medication
								packaging, a pill organiser or another suitable location.
							</p>
							<p className="mt-3 text-(--text-secondary)">
								Users can associate one or more medications with the same
								SmartTag and record medication intake by holding a compatible
								smartphone against the sticker. SmartTag provides a practical
								alternative to manually recording intake in the app and
								supports compatible Android and iOS devices.
							</p>
						</article>
						<article className="card">
							<h3 className="text-lg font-semibold text-emerald-300">
								Functional self-assessment
							</h3>
							<p className="mt-3 text-(--text-secondary)">
								Through eight questions about everyday activities and abilities,
								users can gain an indication of their current functional
								ability, presented on a nine-level scale. Repeating the
								self-assessment at intervals can help users become more aware
								of changes in their functional ability over time.
							</p>
							<p className="mt-3 text-(--text-secondary)">
								The feature is inspired by the Clinical Frailty Scale (CFS)
								and is currently primarily intended for people aged 65 and
								over, but may also be relevant to younger people living with
								health challenges. It is not a validated clinical CFS
								assessment and does not replace an assessment by a healthcare
								professional.
							</p>
						</article>
						<article className="card">
							<h3 className="text-lg font-semibold text-emerald-300">
								Profile sharing
							</h3>
							<p className="mt-3 text-(--text-secondary)">
								Users can voluntarily share selected information with family
								members, carers or other trusted individuals. This can make it
								easier for others to provide practical support with medication
								routines and everyday health management.
							</p>
							<p className="mt-3 text-(--text-secondary)">
								Users decide who they share information with, which information
								each person can access and when to end sharing.
							</p>
						</article>
						<article className="card sm:col-span-2">
							<h3 className="text-lg font-semibold text-emerald-300">
								Community-based health and wellbeing services
							</h3>
							<p className="mt-3 text-(--text-secondary)">
								Managing one&apos;s health involves more than medication and medical
								treatment. Tablaid helps users discover accessible
								health-promoting activities and services, including municipal
								health promotion programmes, local peer-support and self-help
								groups, educational courses, physical and social activities,
								and services provided by patient associations, charities and
								voluntary organisations.
							</p>
							<p className="mt-3 text-(--text-secondary)">
								Using information about the therapeutic uses of registered
								medications, any adjustments made by the user and geographical
								relevance, Tablaid automatically presents suggestions for
								potentially relevant services within the app. Organisations
								providing these services do not receive access to individual
								users&apos; identities, medication records or other personal health
								information through the offer platform. Suggestions support
								discovery and personal choice; they are not individual medical
								recommendations.
							</p>
						</article>
					</div>
				</div>
			</section>

			<section className="mx-[7vw] py-16 section-lighter">
				<div className="mx-auto max-w-(--max-w) px-6">
					<h2 className="text-3xl font-semibold text-white">
						Beyond the app – new opportunities in healthcare
					</h2>
					<p className="mt-4 max-w-3xl text-(--text-secondary)">
						The technology and expertise developed through the Tablaid app
						provide a foundation for exploring potential new applications
						within the health and care sector, including digital patient
						pathways, patient follow-up and home-based care.
					</p>
					<p className="mt-3 max-w-3xl text-(--text-secondary)">
						Our ambition is to develop scalable solutions that address
						practical healthcare needs while building on our existing
						technological foundation.
					</p>
					<p className="mt-4 max-w-3xl text-(--text-secondary)">
						Initially, Tablaid is focused on the Norwegian market. Continued
						application of our technology may offer opportunities across
						different parts of the health and care sector.
					</p>
					<div className="mt-8 grid gap-6 sm:grid-cols-2">
						<article className="card">
							<h3 className="text-lg font-semibold text-emerald-300">
								Individuals and families
							</h3>
							<p className="mt-3 text-(--text-secondary)">
								The Tablaid app provides digital tools for medication
								management, self-assessment, support from trusted individuals
								and access to health-promoting services.
							</p>
						</article>
						<article className="card">
							<h3 className="text-lg font-semibold text-emerald-300">
								Municipalities, organisations and healthcare providers
							</h3>
							<p className="mt-3 text-(--text-secondary)">
								The organisation platform provides a channel for sharing
								health-promoting activities, information and support services.
								Further development may also support preventive health and
								self-management.
							</p>
						</article>
						<article className="card">
							<h3 className="text-lg font-semibold text-emerald-300">
								Specialist and private health and care services
							</h3>
							<p className="mt-3 text-(--text-secondary)">
								Potential future applications could include digital patient
								pathways, patient preparation and follow-up, and support at
								home. These are areas for further exploration and assessment.
							</p>
						</article>
						<article className="card">
							<h3 className="text-lg font-semibold text-emerald-300">
								International opportunities
							</h3>
							<p className="mt-3 text-(--text-secondary)">
								In the longer term, the technology could be adapted for other
								markets, taking account of local languages, health systems,
								medicines databases and regulatory requirements.
							</p>
						</article>
					</div>
				</div>
			</section>

			<section className="mx-[7vw] py-16 section-dark">
				<div className="mx-auto max-w-(--max-w) px-6">
					<h2 className="text-3xl font-semibold text-white">
						From development to commercialisation
					</h2>
					<p className="mt-4 max-w-3xl text-(--text-secondary)">
						Tablaid has developed a functional application for both Android and
						iOS, supported by a digital platform for organisations providing
						health-promoting services. Our current focus includes user testing,
						documenting user value and further product development.
					</p>
					<p className="mt-3 max-w-3xl text-(--text-secondary)">
						Our commercial strategy includes subscription-based services,
						organisational agreements, paid development projects and pilot
						projects, with opportunities for recurring revenue through
						licensing, operational and service agreements. These represent
						potential future revenue streams rather than established sources of
						revenue. Through the reuse and further development of existing
						technology, we aim to establish a foundation for sustainable growth.
					</p>
					<h3 className="mt-8 text-xl font-semibold text-emerald-300">
						What could investment support?
					</h3>
					<p className="mt-3 max-w-3xl text-(--text-secondary)">
						Further investment could strengthen Tablaid&apos;s product
						development and commercial execution. More information about
						capital requirements, the funding plan and milestones can be
						discussed with prospective investors.
					</p>
					<ul className="mt-4 space-y-2 list-disc list-inside text-(--text-secondary)">
						<li>Piloting and documenting user and customer value.</li>
						<li>
							Further development of existing products and the user experience.
						</li>
						<li>Developing new solutions and commercial collaborations.</li>
						<li>
							Privacy, information security and necessary regulatory
							clarifications.
						</li>
						<li>
							Strengthening development capacity and commercial execution.
						</li>
					</ul>
				</div>
			</section>

			<section className="mx-[7vw] py-16 section-lighter">
				<div className="mx-auto max-w-(--max-w) px-6">
					<h2 className="text-3xl font-semibold text-white">
						The people behind Tablaid
					</h2>
					<p className="mt-4 max-w-3xl text-(--text-secondary)">
						Tablaid was founded by Gaute Birkeland Kjellsen, a Norwegian nurse
						anaesthetist with clinical experience and a background in the
						medical device industry. The original idea emerged from his
						experience of managing daily medication. What began as a need for a
						simpler way to record medication intake has evolved into a broader
						concept for self-management, preventive health and support from
						trusted individuals.
					</p>
					<p className="mt-3 max-w-3xl text-(--text-secondary)">
						Today, Tablaid combines clinical insight with expertise in software
						development, product development and commercialisation.
					</p>
				</div>
			</section>

			<section className="px-6 py-20 section-soft">
				<div className="mx-auto max-w-(--max-w) text-center">
					<h2 className="text-3xl font-semibold text-white">Let’s connect</h2>
					<p className="mx-auto mt-4 max-w-3xl text-(--text-secondary)">
						We welcome dialogue with healthcare providers, organisations,
						research and innovation communities, strategic partners, investors
						and individuals interested in contributing to our development.
						Whether you are interested in our existing product or exploring
						potential applications of our technology, we would be happy to hear
						from you.
					</p>
					<Link href="/kontakt" className="button-primary mt-7 inline-flex">
						Contact Tablaid
					</Link>
				</div>
			</section>
		</main>
	);
}
