import { Metadata } from "next";
import { COMPANY, CONTACT } from "@/lib/constants";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Politique de Confidentialité",
  description: `Politique de confidentialité et protection des données personnelles de ${COMPANY.name}.`,
};

export default function PolitiqueConfidentialite() {
  return (
    <>
      <Navbar />
      <main role="main" className="pt-32 pb-20 min-h-screen">
        <div className="max-w-3xl mx-auto px-6">
          <h1 className="section-title mb-10">Politique de Confidentialité</h1>

          <div className="prose prose-gray max-w-none space-y-8 text-text-secondary text-sm leading-body">
            <section>
              <h2 className="font-display font-bold text-text-primary text-xl mb-3">
                Collecte des données
              </h2>
              <p>
                Dans le cadre de l&apos;utilisation du formulaire de contact présent sur le site, {COMPANY.name} collecte les données personnelles suivantes : nom, prénom, adresse email, numéro de téléphone, nom de l&apos;entreprise et secteur d&apos;activité.
              </p>
              <p>
                Ces données sont collectées uniquement dans le but de répondre à votre demande de diagnostic et de vous proposer un accompagnement adapté.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-text-primary text-xl mb-3">
                Utilisation des données
              </h2>
              <p>
                Les données collectées sont utilisées exclusivement pour :
              </p>
              <ul className="list-disc pl-5 space-y-1 mt-3">
                <li>Répondre à votre demande de diagnostic ou d&apos;information</li>
                <li>Vous contacter dans le cadre de votre projet de certification</li>
                <li>Améliorer la qualité de nos services</li>
              </ul>
              <p className="mt-3">
                Vos données ne sont jamais vendues, louées ou transmises à des tiers à des fins commerciales.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-text-primary text-xl mb-3">
                Conservation des données
              </h2>
              <p>
                Les données personnelles sont conservées pour une durée maximale de 36 mois à compter de votre dernière interaction avec {COMPANY.name}, sauf obligation légale contraire.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-text-primary text-xl mb-3">
                Vos droits
              </h2>
              <p>
                Conformément à la loi n° 09-08 relative à la protection des personnes physiques à l&apos;égard du traitement des données à caractère personnel, vous disposez d&apos;un droit d&apos;accès, de rectification, de suppression et d&apos;opposition concernant vos données personnelles.
              </p>
              <p className="mt-3">
                Pour exercer ces droits, contactez-nous à :
                <a href={CONTACT.emailHref} className="text-emerald hover:underline ml-1">{CONTACT.email}</a>.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-text-primary text-xl mb-3">
                Cookies
              </h2>
              <p>
                Ce site n&apos;utilise pas de cookies de traçage publicitaire. Seuls des cookies techniques essentiels au bon fonctionnement du site peuvent être utilisés.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-text-primary text-xl mb-3">
                Contact
              </h2>
              <p>
                Pour toute question relative à la protection de vos données personnelles :
              </p>
              <ul className="list-disc pl-5 space-y-1 mt-3">
                <li>Email : <a href={CONTACT.emailHref} className="text-emerald hover:underline">{CONTACT.email}</a></li>
                <li>Téléphone : <a href={CONTACT.phoneTel} className="text-emerald hover:underline">{CONTACT.phone}</a></li>
                <li>Adresse : {CONTACT.location}</li>
              </ul>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
