"use client";

import { useEffect, useRef, useState } from "react";

const initialForm = {
  name: "",
  phone: "",
  message: "",
  imageUrl: "",
};

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState<null | string>(null);
  const [sending, setSending] = useState(false);
  const lastSentRef = useRef<string>("");

  const submit = async () => {
    if (sending) return;
    setSending(true);
    setStatus("Duke derguar...");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json();
        setStatus(data.error ?? "Nuk u dergua.");
        return;
      }

      setForm(initialForm);
      lastSentRef.current = "";
      setStatus("Mesazhi u dergua me sukses.");
    } catch (error) {
      console.error(error);
      setStatus("Ndodhi nje gabim.");
    } finally {
      setSending(false);
    }
  };

  useEffect(() => {
    const ready =
      form.name.trim().length > 1 &&
      form.phone.trim().length > 5 &&
      form.message.trim().length > 5;

    if (!ready) {
      setStatus("Plotësoni të gjitha fushat për dërgim automatik.");
      return;
    }

    const payload = JSON.stringify(form);
    if (payload === lastSentRef.current) {
      return;
    }

    setStatus("Duke përgatitur dërgimin automatik...");
    const timer = setTimeout(() => {
      lastSentRef.current = payload;
      submit();
    }, 1200);

    return () => clearTimeout(timer);
  }, [form, sending]);

  return (
    <form
      className="glass grid gap-3 rounded-3xl p-6"
      onSubmit={(event) => event.preventDefault()}
    >
      <h3 className="text-2xl font-semibold">Porosit tani</h3>
      <p className="text-sm text-[color:var(--muted)]">
        Na shkruani per cmim, dizajn ose torte te personalizuar. Mund te dergoni
        edhe link te fotos per reference.
      </p>
      <input
        className="w-full rounded-2xl border border-white/70 bg-white/80 px-4 py-3 text-sm outline-none focus:border-[#cc5a2b]"
        placeholder="Emri dhe mbiemri"
        value={form.name}
        onChange={(event) =>
          setForm((prev) => ({ ...prev, name: event.target.value }))
        }
        required
      />
      <input
        className="w-full rounded-2xl border border-white/70 bg-white/80 px-4 py-3 text-sm outline-none focus:border-[#cc5a2b]"
        placeholder="Numri i telefonit"
        value={form.phone}
        onChange={(event) =>
          setForm((prev) => ({ ...prev, phone: event.target.value }))
        }
        required
      />
      <textarea
        className="min-h-[140px] w-full rounded-2xl border border-white/70 bg-white/80 px-4 py-3 text-sm outline-none focus:border-[#cc5a2b]"
        placeholder="Pershkrimi i tortes ose porosise"
        value={form.message}
        onChange={(event) =>
          setForm((prev) => ({ ...prev, message: event.target.value }))
        }
        required
      />
      <input
        className="w-full rounded-2xl border border-white/70 bg-white/80 px-4 py-3 text-sm outline-none focus:border-[#cc5a2b]"
        placeholder="Link foto (opsional)"
        value={form.imageUrl}
        onChange={(event) =>
          setForm((prev) => ({ ...prev, imageUrl: event.target.value }))
        }
      />
      {status ? (
        <p className="text-sm text-[color:var(--muted)]">{status}</p>
      ) : null}
    </form>
  );
}
