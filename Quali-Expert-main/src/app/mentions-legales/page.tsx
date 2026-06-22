import { Metadata } from "next";
import { COMPANY, CONTACT } from "@/lib/constants";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Mentions Légales",
  description: `Mentions légales du site ${COMPANY.name} — Cabinet de conseil QHSE à Casablanca, Maroc.`,
};

export default function MentionsLegales() {
  return (
    <>
      <Navbar />
      <main role="main" className="pt-32 pb-20 min-h-screen">
        <div className="max-w-3xl mx-auto px-6">
          <h1 className="section-title mb-10">Mentions Légales</h1>

          <div className="prose prose-gray max-w-none space-y-8 text-text-secondary text-sm leading-body">
            <section>
              <h2 className="font-display font-bold text-text-primary text-xl mb-3">
                Éditeur du site
              </h2>
              <p>
                Le site <strong>quali-expert.vercel.app</strong> est édité par {COMPANY.name},
                cabinet de conseil, formation et accompagnement QHSE.
              </p>
              <ul className="list-disc pl-5 space-y-1 mt-3">
                <li>Raison sociale : {COMPANY.name}</li>
                <li>Siège social : {CONTACT.location}</li>
                <li>Téléphone : <a href={CONTACT.phoneTel} className="text-emerald hover:underline">{CONTACT.phone}</a></li>
                <li>Email : <a href={CONTACT.emailHref} className="text-emerald hover:underline">{CONTACT.email}</a></li>
                <li>Année de création : {COMPANY.founded}</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display font-bold text-text-primary text-xl mb-3">
                Hébergement
              </h2>
              <p>
                Ce site est hébergé par Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-text-primary text-xl mb-3">
                Propriété intellectuelle
              </h2>
              <p>
                L&apos;ensemble des contenus (textes, images, logos, éléments graphiques) présents sur ce site sont la propriété exclusive de {COMPANY.name} ou de ses partenaires. Toute reproduction, représentation ou diffusion, totale ou partielle, sans autorisation expresse, est interdite.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-text-primary text-xl mb-3">
                Responsabilité
              </h2>
              <p>
                {COMPANY.name} s&apos;efforce d&apos;assurer l&apos;exactitude des informations diffusées sur ce site. Toutefois, {COMPANY.name} ne pourra être tenu responsable des omissions, inexactitudes ou de toute modification ultérieure des informations.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-text-primary text-xl mb-3">
                Contact
              </h2>
              <p>
                Pour toute question relative aux présentes mentions légales, vous pouvez nous contacter à l&apos;adresse :
                <a href={CONTACT.emailHref} className="text-emerald hover:underline ml-1">{CONTACT.email}</a>.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
