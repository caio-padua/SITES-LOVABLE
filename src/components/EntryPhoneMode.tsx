import { useId } from "react";

/** Square controls with radio semantics: exactly one phone format is active. */
export function EntryPhoneMode({ international, onChange, language, disabled = false }: {
  international: boolean;
  onChange: (international: boolean) => void;
  language: "pt" | "en";
  disabled?: boolean;
}) {
  const name = useId();
  return (
    <fieldset className="paxmed-entry-phone-modes" disabled={disabled}>
      <legend className="sr-only">{language === "pt" ? "Formato do telefone" : "Phone format"}</legend>
      {[false, true].map((mode) => (
        <label key={String(mode)} className="paxmed-entry-choice">
          <input type="radio" name={name} checked={international === mode} onChange={() => onChange(mode)} className="paxmed-entry-check" />
          <span>{mode
            ? (language === "pt" ? "Número internacional" : "International number")
            : (language === "pt" ? "Número do Brasil" : "Brazilian number")}</span>
        </label>
      ))}
    </fieldset>
  );
}