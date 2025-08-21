import { IonPage, IonContent } from "@ionic/react";
import { BookingForm } from "@/components/booking/BookingForm";
import BackgroundBlur from "@/components/BackgroundBlur";

export default function BookingPage() {
  return (
    <IonPage>
      {/* fond blur en-dessous */}
      <BackgroundBlur />
      <IonContent fullscreen>
        {/* contenu au-dessus du blur */}
        <div className="relative z-[2] page bg-transparent">
          <header className="header-bg">
            <div className="wrap flex items-center justify-between py-4">
              <span className="text-base font-semibold tracking-wide text-[var(--ink)]">
                RouleFlexCar
              </span>
              <a
                href="tel:21621379632"
                className="text-sm text-[var(--ink)]/70 hover:text-[var(--ink)]"
              >
                Assistance 24/7 · 216 21 379 632
              </a>
            </div>
          </header>

          <main className="wrap w-full py-8 md:py-10">
            <h1 className="mb-1 text-[28px] md:text-[32px] font-extrabold text-[var(--ink)]">
              Réserver une voiture
            </h1>
            <p className="mb-6 text-[var(--ink)]/70">
              Remplis le formulaire. On ouvre WhatsApp avec ton message
              pré-rempli.
            </p>

            <BookingForm />

            <p className="mt-4 text-center text-xs text-[var(--ink)]/60">
              Envoi via WhatsApp. Aucune donnée stockée sur ce site.
            </p>
          </main>

          <footer className="py-4 text-center text-xs text-[var(--ink)]/60">
            © {new Date().getFullYear()} RouleFlexCar — Bardo, Tunis
          </footer>
        </div>
      </IonContent>
    </IonPage>
  );
}
