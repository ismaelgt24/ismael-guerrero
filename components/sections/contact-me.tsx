"use client"

import { useState, type FormEvent } from "react"
import { Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

const FORMSPREE_ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT
const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL

type Status = "idle" | "sending" | "sent" | "mailto" | "error"

export default function ContactMe() {
  const [status, setStatus] = useState<Status>("idle")

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)

    if (FORMSPREE_ENDPOINT) {
      setStatus("sending")

      try {
        const response = await fetch(FORMSPREE_ENDPOINT, {
          method: "POST",
          body: data,
          headers: { Accept: "application/json" },
        })

        if (!response.ok) throw new Error("No se pudo enviar el formulario")

        form.reset()
        setStatus("sent")
      } catch {
        setStatus("error")
      }

      return
    }

    if (CONTACT_EMAIL) {
      const body = [
        `Nombre: ${String(data.get("name") ?? "")}`,
        `Correo: ${String(data.get("email") ?? "")}`,
        "",
        String(data.get("message") ?? ""),
      ].join("\n")

      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
        "Nuevo mensaje desde el portafolio"
      )}&body=${encodeURIComponent(body)}`
      setStatus("mailto")
      return
    }

    setStatus("error")
  }

  const isSending = status === "sending"
  const isConfigured = Boolean(FORMSPREE_ENDPOINT || CONTACT_EMAIL)

  return (
    <section
      id="Contact"
      className="container mx-auto px-4 py-10 sm:px-6 sm:py-12 md:py-20 lg:py-24 2xl:max-w-[1400px]"
    >
      <h2 className="mb-3 text-sm font-semibold tracking-wider text-primary uppercase lg:text-base">
        Contáctame
      </h2>
          <h3 className="text-center text-4xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            ¿Tienes un proyecto en mente?
          </h3>
      <div className="mx-auto mt-5 max-w-lg w-ful">
        <div className="flex flex-col gap-2 text-center mb-8 md:mb-6 w-full">
          <p className="mx-auto max-w-md text-muted-foreground text-lg md:text-xl">
            Me encantaría saber de ti. Rellena el formulario y te responderé lo
            antes posible.
          </p>
        </div>

        <Card className="border-border/40 bg-muted dark:border-foreground/10 dark:bg-[color-mix(in_oklch,var(--background),var(--foreground)_5%)]">
          <CardContent>
            <form
              className="space-y-5 md:space-y-6"
              method="POST"
              action={FORMSPREE_ENDPOINT}
              onSubmit={handleSubmit}
            >
              <input
                type="hidden"
                name="_subject"
                value="Nuevo mensaje desde el portafolio"
              />

              <div>
                <Label htmlFor="name" className="mb-2 block">
                  Nombre
                </Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="Tu nombre"
                  autoComplete="name"
                  className="bg-white text-foreground border-foreground/20 placeholder:text-foreground/50 dark:border-background dark:bg-foreground dark:text-background dark:placeholder:text-background/60"
                  required
                />
              </div>

              <div>
                <Label htmlFor="email" className="mb-2 block">
                  Correo electrónico
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Tu correo electrónico"
                  autoComplete="email"
                  className="bg-white text-foreground border-foreground/20 placeholder:text-foreground/50 dark:border-background dark:bg-foreground dark:text-background dark:placeholder:text-background/60"
                  required
                />
              </div>

              <div>
                <Label htmlFor="message" className="mb-2 block">
                  Mensaje
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Escribe tu mensaje..."
                  required
                  className="resize-none bg-white text-foreground border-foreground/20 placeholder:text-foreground/50 dark:border-background dark:bg-foreground dark:text-background dark:placeholder:text-background/60"
                />
              </div>

              <div className="w-full flex justify-center items-center gap-2.5">
              <Button
                type="submit"
                  className=" shrink-0 rounded-4xl px-5 text-sm text-white focus-visible:ring-foreground sm:w-auto lg:px-6"
                disabled={isSending}
                aria-busy={isSending}
              >
                {isSending ? (
                  <>
                    <Loader2
                      className="size-4 animate-spin"
                      aria-hidden="true"
                    />
                    Enviando...
                  </>
                ) : (
                  "Enviar mensaje"
                )}
              </Button>
              </div>

              <div aria-live="polite" role="status">
                {status === "sent" && (
                  <p className="text-center text-sm text-muted-foreground">
                    ¡Gracias por escribirme! Te responderé lo antes posible.
                  </p>
                )}
                {status === "mailto" && (
                  <p className="text-center text-sm text-muted-foreground">
                    Se abrió tu cliente de correo con el mensaje. Envíalo para
                    completar el contacto.
                  </p>
                )}
                {status === "error" && (
                  <p className="text-center text-sm text-destructive">
                    {isConfigured
                      ? "No se pudo enviar el mensaje. Inténtalo de nuevo."
                      : "El formulario no está disponible en este momento."}
                    {CONTACT_EMAIL ? (
                      <>
                        {" "}
                        Escríbeme a{" "}
                        <a
                          href={`mailto:${CONTACT_EMAIL}`}
                          className="underline underline-offset-4"
                        >
                          {CONTACT_EMAIL}
                        </a>
                        .
                      </>
                    ) : null}
                  </p>
                )}
              </div>

              {/* <p className="text-center text-sm text-muted-foreground">
                Responderé tu mensaje en 1-2 días hábiles.
              </p> */}
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
