"use client";

import { FormEvent, useState } from "react";

export function ReservationForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <>
      {submitted && (
        <div className="mt-6 rounded-2xl border border-[#8fb66b] bg-[#eef7e8] p-4 font-semibold text-[#426a28]">
          Reserva recibida. Te contactaremos pronto para confirmarla.
        </div>
      )}
      <form
        onSubmit={handleSubmit}
        className="grid gap-4 rounded-[2rem] border border-[#ead8bd] bg-[#fffaf2] p-5 shadow-xl shadow-[#8a5b36]/10 sm:grid-cols-2 sm:p-8"
      >
        <FormField label="Nombre" name="name" type="text" />
        <FormField label="Email" name="email" type="email" />
        <FormField label="Teléfono" name="phone" type="tel" />
        <FormField label="Fecha" name="date" type="date" />
        <FormField label="Hora" name="time" type="time" />
        <FormField label="Personas" name="people" type="number" min="1" />
        <label className="sm:col-span-2">
          <span className="mb-2 block text-sm font-semibold text-[#5f321d]">Mensaje</span>
          <textarea
            name="message"
            rows={5}
            className="w-full rounded-2xl border border-[#d8c1a1] bg-white px-4 py-3 outline-none transition focus:border-[#b15f2b] focus:ring-4 focus:ring-[#d8a25e]/20"
            placeholder="Alergias, celebración o cualquier detalle importante"
          />
        </label>
        <button className="rounded-full bg-[#b15f2b] px-6 py-3 font-semibold text-white shadow-lg shadow-[#b15f2b]/20 transition hover:bg-[#7a3f20] sm:col-span-2">
          Enviar reserva
        </button>
      </form>
    </>
  );
}

function FormField({
  label,
  name,
  type,
  min,
}: {
  label: string;
  name: string;
  type: string;
  min?: string;
}) {
  return (
    <label>
      <span className="mb-2 block text-sm font-semibold text-[#5f321d]">{label}</span>
      <input
        required
        name={name}
        type={type}
        min={min}
        className="w-full rounded-2xl border border-[#d8c1a1] bg-white px-4 py-3 outline-none transition focus:border-[#b15f2b] focus:ring-4 focus:ring-[#d8a25e]/20"
      />
    </label>
  );
}
