import { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const PHONE = import.meta.env.VITE_WA_PHONE as string; // ex: 21621xxxxxx
const encode = (s: string) => encodeURIComponent(s).replace(/%20/g, "+");
const CAR_TYPES = [
  "Citadine",
  "Berline",
  "SUV",
  "Familiale",
  "Haut de gamme",
] as const;

export function BookingForm() {
  const [name, setName] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [car, setCar] = useState("");
  const [loc, setLoc] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const errors = useMemo(() => {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = "Obligatoire";
    if (!start) e.start = "Date requise";
    if (!end) e.end = "Date requise";
    if (start && end && new Date(end) < new Date(start))
      e.end = "Fin après début";
    if (!car) e.car = "Choisis un type";
    if (!loc.trim()) e.loc = "Lieu requis";
    if (phone && !/^[0-9+\s\-()]{6,}$/.test(phone)) e.phone = "Numéro invalide";
    if (!PHONE) e.cfg = "VITE_WA_PHONE manquant";
    return e;
  }, [name, start, end, car, loc, phone]);

  const isValid = Object.keys(errors).length === 0;

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    if (!isValid) {
      const missing: string[] = [];
      if (errors.name) missing.push("Nom & Prénom");
      if (errors.start) missing.push("Date de début");
      if (errors.end) missing.push("Date de fin");
      if (errors.car) missing.push("Type de voiture");
      if (errors.loc) missing.push("Lieu de livraison");
      const extra =
        errors.end === "Fin après début"
          ? "\n• La date de fin doit être après la date de début."
          : "";
      alert(
        `Merci de compléter les champs obligatoires :\n• ${missing.join(
          "\n• "
        )}${extra}`
      );
      return;
    }

    const msg = `Bonjour, je souhaite réserver une voiture.
Nom: ${name}
Téléphone: ${phone || "—"}
Dates: ${start} → ${end}
Type: ${car}
Lieu de livraison: ${loc}
Notes: ${notes || "—"}`;

    window.open(`https://wa.me/${PHONE}?text=${encode(msg)}`, "_blank");
  };

  return (
    <Card className="mx-auto w-full max-w-[760px] rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-white/85 backdrop-blur-md shadow-sm">
      <CardHeader className="pb-0">
        <CardTitle className="text-[18px] font-semibold text-[var(--ink)]">
          Réservation
        </CardTitle>
      </CardHeader>

      <CardContent className="p-4 md:p-6">
        <form onSubmit={onSubmit} className="grid gap-6">
          {submitted && !isValid && (
            <div className="rounded-md bg-red-100 text-red-700 p-3 text-sm">
              Merci de remplir tous les champs obligatoires.
            </div>
          )}

          {/* Nom */}
          <div className="grid gap-1.5">
            <Label htmlFor="name">
              Nom & Prénom <span className="text-red-600">*</span>
            </Label>
            <Input
              id="name"
              className="h-12 text-[15px]"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: Ahmed Ben Ali"
            />
            {errors.name && (
              <span className="text-xs text-red-600">{errors.name}</span>
            )}
          </div>

          {/* Dates */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="grid gap-1.5">
              <Label htmlFor="start">Début</Label>
              <Input
                id="start"
                type="date"
                className="h-12 text-[15px]"
                value={start}
                onChange={(e) => setStart(e.target.value)}
                min={new Date().toISOString().slice(0, 10)}
              />
              {errors.start && (
                <span className="text-xs text-red-600">{errors.start}</span>
              )}
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="end">Fin</Label>
              <Input
                id="end"
                type="date"
                className="h-12 text-[15px]"
                value={end}
                onChange={(e) => setEnd(e.target.value)}
                min={start || new Date().toISOString().slice(0, 10)}
              />
              {errors.end && (
                <span className="text-xs text-red-600">{errors.end}</span>
              )}
            </div>
          </div>

          {/* Détails */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="grid gap-1.5">
              <Label>Type de voiture</Label>
              <Select value={car} onValueChange={setCar}>
                <SelectTrigger className="h-12 text-[15px] bg-white">
                  <SelectValue placeholder="Choisir…" />
                </SelectTrigger>
                {/* menu sombre lisible */}
                <SelectContent className="radix-menu-dark">
                  {CAR_TYPES.map((t) => (
                    <SelectItem key={t} value={t}>
                      {t}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.car && (
                <span className="text-xs text-red-600">{errors.car}</span>
              )}
            </div>

            <div className="grid gap-1.5">
              <Label htmlFor="loc">Lieu de livraison</Label>
              <Input
                id="loc"
                className="h-12 text-[15px]"
                value={loc}
                onChange={(e) => setLoc(e.target.value)}
                placeholder="Ex: Aéroport Tunis-Carthage"
              />
              {errors.loc && (
                <span className="text-xs text-red-600">{errors.loc}</span>
              )}
            </div>
          </div>

          {/* Contact */}
          <div className="grid gap-1.5">
            <Label htmlFor="phone">Téléphone (optionnel)</Label>
            <Input
              id="phone"
              className="h-12 text-[15px]"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Ex: 21621XXXXXX"
            />
            {errors.phone && (
              <span className="text-xs text-red-600">{errors.phone}</span>
            )}
          </div>

          {/* Notes */}
          <div className="grid gap-1.5">
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              className="min-h-28 text-[15px]"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Siège bébé, N° vol, horaires…"
            />
          </div>

          {/* CTA WhatsApp – plus grand */}
          <Button
            type="submit"
            className="btn-wa block w-full mx-auto h-14 rounded-[20px] text-[16px] font-semibold
                       flex items-center justify-center gap-3"
            aria-label="Envoyer sur WhatsApp"
          >
            <svg width="22" height="22" viewBox="0 0 32 32" aria-hidden="true">
              <path
                fill="currentColor"
                d="M19.11 17.27c-.28-.14-1.6-.79-1.85-.88c-.25-.09-.43-.14-.61.14c-.18.28-.7.88-.86 1.06c-.16.18-.32.2-.6.07c-.28-.14-1.17-.43-2.23-1.38c-.82-.73-1.37-1.63-1.53-1.9c-.16-.28-.02-.43.12-.57c.12-.12.28-.32.42-.48c.14-.16.18-.28.28-.46c.09-.18.05-.34-.02-.48c-.07-.14-.61-1.47-.84-2.01c-.22-.53-.45-.46-.61-.46h-.52c-.18 0-.48.07-.73.34c-.25.28-.96.94-.96 2.29c0 1.35.98 2.66 1.11 2.84c.14.18 1.93 2.95 4.68 4.03c.65.27 1.16.43 1.56.55c.65.21 1.25.18 1.72.11c.52-.08 1.6-.65 1.83-1.27c.23-.62.23-1.15.16-1.27c-.07-.12-.25-.2-.53-.34zM16.03 3C9.41 3 4 8.41 4 15.03c0 2.65.87 5.1 2.33 7.08L4.67 29l7.08-1.62A11.96 11.96 0 0 0 28 15.03C28 8.41 22.65 3 16.03 3zm0 21.58c-2.33 0-4.49-.74-6.26-2l-.44-.31l-4.17.95l.98-4.07l-.32-.42a10.36 10.36 0 1 1 8.21 5.85z"
              />
            </svg>
            Envoyer sur WhatsApp
          </Button>

          {errors.cfg && (
            <span className="text-xs text-red-600">{errors.cfg}</span>
          )}
        </form>
      </CardContent>
    </Card>
  );
}
