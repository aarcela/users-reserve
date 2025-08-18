import Link from "next/link";
import { Button } from "./ui/button";

export default function Header() {
  return (
    <div className="flex flex-col gap-12 items-center">
      {/* Doctor Image & Info */}
      <div className="flex flex-col items-center">
        <h1 className="text-3xl lg:text-4xl !leading-tight mx-auto max-w-xl text-center font-bold">
          Portal de Pacientes Dr. Saddy Silva
        </h1>
        <p className="text-center text-gray-600 mt-2 max-w-md">
          Especialista en Traumatología. Atención en consultas regulares, plasma
          y post-operatorio.
        </p>
      </div>
      {/* Quick Action */}
      <div className="flex flex-col gap-2 items-center w-full">
        <h2 className="font-semibold">Gestiona tus citas de forma rápida</h2>
        <Button asChild size="sm" className="w-2/3 md:w-1/3">
          <Link href="/protected">Agendar cita</Link>
        </Button>
      </div>
      {/* Services Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-3xl mt-6">
        <div className="bg-blue-50 p-4 rounded shadow">
          <h3 className="font-bold mb-2">Regular</h3>
          <p>Consulta general para diagnóstico y seguimiento de lesiones.</p>
        </div>
        <div className="bg-blue-50 p-4 rounded shadow">
          <h3 className="font-bold mb-2">Plasma</h3>
          <p>
            Tratamiento con plasma para recuperación y regeneración de tejidos.
          </p>
        </div>
        <div className="bg-blue-50 p-4 rounded shadow">
          <h3 className="font-bold mb-2">Post-operatorio</h3>
          <p>
            Control y seguimiento después de cirugía para una recuperación
            óptima.
          </p>
        </div>
      </div>
      {/* Step-by-Step Guide */}
      <div className="w-full max-w-2xl mt-8">
        <h2 className="text-lg font-semibold mb-3 text-blue-700 text-center">
          ¿Cómo agendar tu cita?
        </h2>
        <ol className="list-decimal list-inside space-y-2 text-gray-700">
          <li>
            <span className="font-bold">Inicia sesión</span> con tu número de
            teléfono (o regístrate si es tu primera vez).
          </li>
          <li>
            <span className="font-bold">Agenda tu cita</span> seleccionando el
            tipo de consulta y la fecha disponible.
          </li>
          <li>
            <span className="font-bold">Acude a tu cita</span> el día y hora
            seleccionados.
          </li>
        </ol>
      </div>
      <div className="w-full p-[1px] bg-gradient-to-r from-transparent via-foreground/10 to-transparent my-8" />
    </div>
  );
}
