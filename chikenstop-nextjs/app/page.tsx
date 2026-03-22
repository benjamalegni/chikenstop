"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Home() {
  const message = "SOS UN CHIKEN LOVER?";
  const router = useRouter();


  return (
    <>
    <main className="flex flex-col items-center justify-center min-h-screen gap-8 bg-[var(--color-accent-primary)] px-6 py-18">

        <div className="flex flex-col items-center gap-8">
          <h1 className="text-9xl font-extrabold text-center text-[var(--color-accent-secondary)]">{message}</h1>
          {/*<video className=" max-w-4xl min-w-0" autoPlay muted loop playsInline>
            <source src="/videos/chicken-tenders-background.webm" type="video/webm" />
          </video>*/}         

          <button
            className="bg-[var(--color-accent-secondary)] cursor-pointer text-[var(--color-accent-primary)] p-4 rounded-lg text-2xl font-bold hover:bg-[var(--color-accent-primary)] hover:text-[var(--color-accent-secondary)]" 
            onClick={() => router.push("/order")}
          >
        HACE TU PEDIDO
          </button>
        </div>
    </main>
        {/*<article className="max-w-4xl min-w-0 bg-white/40 min-w-full p-6">
          <p className="text-2xl font-bold text-[var(--color-accent-secondary)]">
            CHIKEN STOP es una empresa que se dedica a la venta de pollos fritos.
          </p>
        
        put information about the company here and maybe google maps location and link
        </article>*/}
    </>
  );
}
