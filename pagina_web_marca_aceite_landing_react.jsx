import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function AceiteBerlangaFinal() {
  return (
    <div className="min-h-screen bg-[#F2F0E8] text-[#502B2E]">

      {/* HERO */}
      <section className="px-6 py-24 md:px-16 lg:px-24 bg-[#502B2E] text-[#F2F0E8]">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-semibold mb-6 tracking-wide">
            Aceite Berlanga
          </h1>
          <p className="text-xl md:text-2xl mb-6 italic text-[#F2F0E8]">
            Virgen Extra de cosecha temprana que no se produce: se cuida 🫒
          </p>
          <p className="max-w-2xl mx-auto text-lg opacity-90 mb-10 leading-8">
            Lo excepcional no necesita hacerse notar, solo hacerse bien.
          </p>
          <div className="flex justify-center gap-4">
            <Button className="bg-[#B1845A] text-white rounded-2xl px-6 py-3">Comprar</Button>
            <Button variant="outline" className="rounded-2xl px-6 py-3 border-[#F2F0E8] text-[#F2F0E8]">Descubrir</Button>
          </div>
        </div>
      </section>

      {/* HISTORIA */}
      <section className="px-6 py-20 md:px-16 lg:px-24 bg-[#F2F0E8]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-semibold mb-8 text-[#502B2E]">Origen</h2>
          <p className="leading-8 mb-4 text-[#502B2E]/90">
            En mitad del mar de olivos que envuelve Úbeda, Antonio Berlanga creció entre madrugadas de octubre.
          </p>
          <p className="leading-8 text-[#502B2E]/90">
            Así nació Berlanga. No como un producto, sino como una respuesta.
          </p>
        </div>
      </section>

      {/* FINCA */}
      <section className="px-6 py-20 md:px-16 lg:px-24 bg-[#F2F0E8] border-t border-[#B1845A]/20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-semibold mb-8 text-[#502B2E]">La finca</h2>
          <p className="leading-8 mb-4 text-[#502B2E]/90">
            La finca “La Consultora” es la cuna de nuestro aceite, sobre una tierra trabajada durante más de 20 años.
          </p>
          <p className="leading-8 text-[#502B2E]/90">
            Un suelo fértil, equilibrado y vivo donde crecen nuestros olivos.
          </p>
        </div>
      </section>

      {/* PRODUCTO */}
      <section className="px-6 py-20 md:px-16 lg:px-24 bg-[#F2F0E8] border-t border-[#B1845A]/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-semibold mb-8 text-[#502B2E]">El aceite</h2>
          <p className="leading-8 mb-6 text-[#502B2E]/90">
            Picual temprano, intenso y elegante. Verde, vivo y con carácter.
          </p>
          <p className="italic text-[#B1845A]">Producción limitada por campaña</p>
        </div>
      </section>

      {/* BOTELLA */}
      <section className="px-6 py-20 md:px-16 lg:px-24 bg-[#502B2E] text-[#F2F0E8]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-semibold mb-8">Diseño</h2>
          <p className="leading-8 mb-4 opacity-90">
            El azul marino evoca las madrugadas frías y la sombra del olivo.
          </p>
          <p className="leading-8 mb-4 opacity-90">
            El dorado refleja el brillo del primer aceite.
          </p>
          <p className="italic text-[#B1845A]">Cada botella es una pequeña joya</p>
        </div>
      </section>

      {/* EXPERIENCIA */}
      <section className="px-6 py-20 md:px-16 lg:px-24 bg-[#F2F0E8]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-semibold mb-8 text-[#502B2E]">Experiencia</h2>
          <p className="leading-8 text-[#502B2E]/90">
            Todos los pedidos incluyen bolsa regalo con nuestros colores. Cada compra está pensada para ser entregada.
          </p>
        </div>
      </section>

      {/* TIENDA */}
      <section className="px-6 py-20 md:px-16 lg:px-24 bg-[#F2F0E8] border-t border-[#B1845A]/20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-semibold text-center mb-12 text-[#502B2E]">Comprar</h2>
          <div className="grid md:grid-cols-3 gap-8">

            <Card className="rounded-3xl shadow bg-white/40 backdrop-blur">
              <CardContent className="p-6 text-center">
                <h3 className="text-xl font-semibold mb-4">Botella</h3>
                <p className="mb-4">500ml</p>
                <p className="text-2xl font-bold mb-6">12€</p>
                <Button className="rounded-2xl">Comprar</Button>
              </CardContent>
            </Card>

            <Card className="rounded-3xl shadow border-2 border-[#B1845A] bg-white/40 backdrop-blur">
              <CardContent className="p-6 text-center">
                <h3 className="text-xl font-semibold mb-4">Pack 3</h3>
                <p className="mb-4 text-[#B1845A]">Recomendado</p>
                <p className="text-2xl font-bold mb-6">34€</p>
                <Button className="rounded-2xl bg-[#B1845A] text-white">Comprar</Button>
              </CardContent>
            </Card>

            <Card className="rounded-3xl shadow bg-white/40 backdrop-blur">
              <CardContent className="p-6 text-center">
                <h3 className="text-xl font-semibold mb-4">Caja 9</h3>
                <p className="mb-4">Regalo empresa</p>
                <p className="text-2xl font-bold mb-6">99€</p>
                <Button className="rounded-2xl">Comprar</Button>
              </CardContent>
            </Card>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-6 py-10 text-center text-sm text-[#502B2E]/70">
        © 2026 Aceite Berlanga · Úbeda (Jaén)
      </footer>

    </div>
  );
}
