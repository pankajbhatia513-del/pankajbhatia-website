// Suggested project structure for deployment with Next.js + Tailwind + Vercel
//
// pankajbhatia-website/
// ├── app/
// │   ├── globals.css
// │   ├── layout.tsx
// │   └── page.tsx   <-- Main homepage component below
// ├── public/
// │   └── profile.jpg (optional later)
// ├── package.json
// ├── tailwind.config.js
// ├── postcss.config.js
// ├── next.config.js
// └── tsconfig.json
//
// Recommended setup steps:
// 1. Install Node.js on your computer
// 2. Create a Next.js app:
//    npx create-next-app@latest pankajbhatia-website --typescript --tailwind
// 3. Replace app/page.tsx with this file
// 4. Push project to GitHub
// 5. Import GitHub repo into Vercel
// 6. Connect pankajbhatia.org domain in Vercel
//
// Future edits are easy:
// - You can edit text directly in files locally using VS Code
// - Push changes to GitHub
// - Vercel automatically updates the live website
// - Or later use a CMS/blog system if desired

export default function PankajBhatiaWebsite() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Hero Section */}
      <section className="max-w-5xl mx-auto px-6 py-24">
        <div className="space-y-8">
          <div>
            <p className="text-sm tracking-[0.25em] uppercase text-gray-500 mb-4">
              Climate Integrity • Carbon Accounting • Sustainability Governance
            </p>
            <h1 className="text-5xl md:text-6xl font-light leading-tight tracking-tight">
              Pankaj Bhatia
            </h1>
          </div>

          <p className="text-xl md:text-2xl text-gray-700 leading-relaxed max-w-4xl font-light">
            The professional home of a deeply experienced and trusted climate standards leader, with more than 25 years of experience helping shape the global climate disclosure, carbon accounting, and sustainability governance ecosystem.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <button className="px-6 py-3 rounded-2xl border border-gray-300 hover:border-gray-500 transition">
              About
            </button>
            <button className="px-6 py-3 rounded-2xl border border-gray-300 hover:border-gray-500 transition">
              Advisory Areas
            </button>
            <button className="px-6 py-3 rounded-2xl border border-gray-300 hover:border-gray-500 transition">
              Speaking & Engagements
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="border-t border-gray-200">
        <div className="max-w-5xl mx-auto px-6 py-20 grid md:grid-cols-3 gap-12">
          <div>
            <h2 className="text-2xl font-medium">About</h2>
          </div>

          <div className="md:col-span-2 space-y-6 text-lg leading-relaxed text-gray-700">
            <p>
              Pankaj Bhatia has spent more than two decades helping build and guide the
              global greenhouse gas accounting ecosystem. He served in leadership roles
              at the Greenhouse Gas Protocol (GHGP), where he helped oversee the
              development of globally adopted standards that today underpin corporate,
              financial, and regulatory climate reporting systems worldwide.
            </p>

            <p>
              His work has focused on maintaining the balance between scientific rigor,
              practical implementation, institutional integrity, and meaningful climate
              impact. Throughout his career, he has worked closely with governments,
              businesses, civil society organizations, financial institutions, and
              international standard-setting bodies.
            </p>

            <p>
              He is particularly interested in advising on the implementation of greenhouse gas accounting and target-setting standards — including GHGP, ISO, and Science Based Targets (SBT) frameworks — within complex business, sectoral, and regulatory contexts. His work focuses on helping organizations apply climate standards with scientific integrity, practical usability, and alignment with broader climate goals.
            </p>
          </div>
        </div>
      </section>

      {/* Advisory Areas */}
      <section className="bg-gray-50 border-t border-gray-200">
        <div className="max-w-5xl mx-auto px-6 py-20">
          <div className="mb-12">
            <h2 className="text-2xl font-medium mb-4">Areas of Engagement</h2>
            <p className="text-lg text-gray-600 max-w-3xl leading-relaxed">
              Selective advisory support, strategic guidance, and thought partnership in areas related to climate integrity, sustainability governance, and institutional development.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              "Carbon accounting and greenhouse gas standards",
              "Climate governance and institutional design",
              "Net-zero strategy and implementation integrity",
              "Corporate sustainability and disclosure systems",
              "Multi-stakeholder governance processes",
              "Climate policy and regulatory transitions",
              "Scientific integrity and implementation feasibility",
              "Board and executive-level strategic advisory"
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm"
              >
                <p className="text-lg text-gray-800">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="border-t border-gray-200">
        <div className="max-w-5xl mx-auto px-6 py-20">
          <div className="max-w-4xl space-y-8">
            <h2 className="text-2xl font-medium">Guiding Perspective</h2>

            <div className="space-y-6 text-lg leading-relaxed text-gray-700">
              <p>
                Effective climate standards and governance systems require a careful
                balance between scientific integrity, practical usability, and broad
                stakeholder trust.
              </p>

              <p>
                Scientific rigor must remain the foundation and ultimate reference point.
                Feasibility and implementation realities matter deeply, but they should
                serve the larger purpose of advancing meaningful climate outcomes rather
                than weakening them.
              </p>

              <p>
                Long-term institutional credibility depends not only on technical quality,
                but also on independence, balanced governance, transparency, and public trust.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-gray-900 text-white">
        <div className="max-w-5xl mx-auto px-6 py-20">
          <div className="space-y-6 max-w-3xl">
            <h2 className="text-3xl font-light">Contact</h2>

            <p className="text-lg text-gray-300 leading-relaxed">
              For selective advisory engagements, speaking opportunities, governance discussions,
              or collaborations related to climate standards and sustainability strategy.
            </p>

            <div className="pt-4 text-lg">
              <p>Email: contact@pankajbhatia.org</p>
              <p className="mt-2">LinkedIn profile coming soon</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
