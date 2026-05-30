"use client";

import { FormEvent, useState } from "react";

const reservationSlots = [
  {
    id: "jun-02",
    weekday: "Mar",
    day: "02",
    month: "Jun",
    note: "Terraza disponible",
    times: ["09:30", "10:30", "12:00", "17:30", "19:00"],
  },
  {
    id: "jun-03",
    weekday: "Mié",
    day: "03",
    month: "Jun",
    note: "Interior y barra",
    times: ["08:30", "11:00", "13:30", "18:00", "20:00"],
  },
  {
    id: "jun-04",
    weekday: "Jue",
    day: "04",
    month: "Jun",
    note: "Últimas mesas",
    times: ["10:00", "12:30", "16:30"],
  },
  {
    id: "jun-05",
    weekday: "Vie",
    day: "05",
    month: "Jun",
    note: "Alta demanda",
    times: ["09:00", "11:30", "18:30", "20:00"],
  },
  {
    id: "jun-06",
    weekday: "Sáb",
    day: "06",
    month: "Jun",
    note: "Brunch",
    times: ["09:30", "10:30", "12:00", "13:00", "19:30"],
  },
  {
    id: "jun-07",
    weekday: "Dom",
    day: "07",
    month: "Jun",
    note: "Cerrado",
    times: [],
  },
];

export function ReservationForm() {
  const [submitted, setSubmitted] = useState(false);
  const [selectedDay, setSelectedDay] = useState(reservationSlots[0]);
  const [selectedTime, setSelectedTime] = useState(reservationSlots[0].times[0]);
  const [confirmedReservation, setConfirmedReservation] = useState<{
    weekday: string;
    day: string;
    month: string;
    time: string;
  } | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setConfirmedReservation({
      weekday: selectedDay.weekday,
      day: selectedDay.day,
      month: selectedDay.month,
      time: selectedTime,
    });
    setSubmitted(true);
    setSelectedDay(reservationSlots[0]);
    setSelectedTime(reservationSlots[0].times[0]);
    event.currentTarget.reset();
  }

  function selectDay(slot: (typeof reservationSlots)[number]) {
    setSubmitted(false);
    setSelectedDay(slot);
    setSelectedTime(slot.times[0] ?? "");
  }

  return (
    <>
      {submitted && (
        <div className="mt-6 rounded-2xl border border-[#8fb66b] bg-[#eef7e8] p-4 text-[#426a28]">
          <p className="font-semibold">Reserva recibida.</p>
          {confirmedReservation && (
            <p className="mt-1 text-sm">
              Hemos guardado tu solicitud para el {confirmedReservation.weekday}{" "}
              {confirmedReservation.day} de {confirmedReservation.month} a las{" "}
              {confirmedReservation.time}. Te contactaremos pronto para confirmarla.
            </p>
          )}
        </div>
      )}
      <form
        onSubmit={handleSubmit}
        className="min-w-0 rounded-[2rem] border border-[#ead8bd] bg-[#fffaf2] p-5 shadow-xl shadow-[#8a5b36]/10 sm:p-8"
      >
        <div className="grid min-w-0 gap-10 xl:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
          <section aria-labelledby="calendar-heading" className="min-w-0">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#b15f2b]">
                  Paso 1
                </p>
                <h3 id="calendar-heading" className="mt-2 text-2xl font-semibold text-[#2b1b13]">
                  Elige día y hora
                </h3>
              </div>
              <p className="hidden text-sm font-medium text-[#6f5546] sm:block">Junio 2026</p>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 xl:grid-cols-3">
              {reservationSlots.map((slot) => {
                const isSelected = selectedDay.id === slot.id;
                const isClosed = slot.times.length === 0;

                return (
                  <button
                    key={slot.id}
                    type="button"
                    disabled={isClosed}
                    onClick={() => selectDay(slot)}
                    className={`min-h-32 rounded-2xl border p-4 text-left transition lg:min-h-28 xl:min-h-32 ${
                      isSelected
                        ? "border-[#b15f2b] bg-[#2b1b13] text-[#fff8ec] shadow-lg shadow-[#8a5b36]/20"
                        : "border-[#ead8bd] bg-white text-[#2b1b13] hover:border-[#d8a25e]"
                    } ${isClosed ? "cursor-not-allowed opacity-55 hover:border-[#ead8bd]" : ""}`}
                  >
                    <span className="text-sm font-semibold uppercase tracking-[0.14em]">
                      {slot.weekday}
                    </span>
                    <span className="mt-2 block text-4xl font-semibold leading-none">{slot.day}</span>
                    <span className="mt-1 block text-sm font-semibold">{slot.month}</span>
                    <span
                      className={`mt-3 block text-xs font-medium ${
                        isSelected ? "text-[#f6dcc0]" : "text-[#6f5546]"
                      }`}
                    >
                      {slot.note}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6">
              <p className="mb-3 text-sm font-semibold text-[#5f321d]">Horas disponibles</p>
              {selectedDay.times.length > 0 ? (
                <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-6 xl:grid-cols-5">
                  {selectedDay.times.map((time) => (
                    <button
                      key={time}
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setSelectedTime(time);
                      }}
                      className={`rounded-full border px-3 py-3 text-sm font-semibold transition ${
                        selectedTime === time
                          ? "border-[#b15f2b] bg-[#b15f2b] text-white shadow-md shadow-[#b15f2b]/20"
                          : "border-[#d8c1a1] bg-white text-[#5f321d] hover:border-[#b15f2b]"
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-[#ead8bd] bg-white p-4 text-sm font-medium text-[#6f5546]">
                  Este día está cerrado. Elige otra fecha para continuar.
                </div>
              )}
            </div>
          </section>

          <section aria-labelledby="details-heading" className="min-w-0">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#b15f2b]">
              Paso 2
            </p>
            <h3 id="details-heading" className="mt-2 text-2xl font-semibold text-[#2b1b13]">
              Tus datos
            </h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <FormField label="Nombre" name="name" type="text" />
              <FormField label="Email" name="email" type="email" />
              <FormField label="Teléfono" name="phone" type="tel" />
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
            </div>
          </section>
        </div>

        <input
          type="hidden"
          name="date"
          value={`${selectedDay.weekday} ${selectedDay.day} ${selectedDay.month}`}
        />
        <input type="hidden" name="time" value={selectedTime} />

        <div className="mt-8 flex min-w-0 flex-col gap-4 rounded-2xl border border-[#ead8bd] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#b15f2b]">
              Selección
            </p>
            <p className="mt-1 font-semibold text-[#2b1b13]">
              {selectedDay.times.length > 0
                ? `${selectedDay.weekday} ${selectedDay.day} de ${selectedDay.month} · ${selectedTime}`
                : "Selecciona un día disponible"}
            </p>
          </div>
          <button
            disabled={!selectedTime}
            className="rounded-full bg-[#b15f2b] px-6 py-3 font-semibold text-white shadow-lg shadow-[#b15f2b]/20 transition hover:bg-[#7a3f20] disabled:cursor-not-allowed disabled:bg-[#d8c1a1] disabled:text-[#6f5546] disabled:shadow-none"
          >
            Enviar reserva
          </button>
        </div>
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
