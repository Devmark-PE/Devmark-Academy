import type { Metadata } from "next";
import Link from "next/link";
import { CabeceraPagina } from "@/components/CabeceraPagina";
import { Boton } from "@/components/piezas";
import { NOMBRE_PUBLICO, fechaLarga, formatoPrecio, textoDias, type Curso, type Grupo } from "@/lib/academia";
import { obtenerCursos } from "@/lib/erp";
import { PRECIOS } from "@/lib/contenido";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Horarios y precios 2027",
  description: "Horarios y precios de los cursos de inteligencia artificial y programación de DEVMARK Academy desde enero de 2027, online y en vivo, desde S/ 1 al día.",
  alternates: { canonical: "/verano/" },
};

/** Todos los grupos, por hora. La ruta sigue siendo /verano/ para no romper enlaces. */
export default async function Verano() {
  const { cursos } = await obtenerCursos();
  const filas: { curso: Curso; grupo: Grupo }[] = cursos
    .flatMap((curso) => curso.grupos.map((grupo) => ({ curso, grupo })))
    .sort((a, b) => (a.grupo.horaInicio + a.grupo.inicio).localeCompare(b.grupo.horaInicio + b.grupo.inicio));

  return (
    <>
      <CabeceraPagina
        migas={[{ nombre: "Horarios 2027", href: "/verano/" }]}
        bajada="Empezamos el 16 de enero, con clase abierta gratis el viernes 15 a las 19:00. Tres clases por semana, online y en vivo, con la grabación de cada una."
        acciones={
          <Boton href="/inscripcion/" variante="light">
            Inscribirme
          </Boton>
        }
      >
        Horarios 2027, <em>desde enero</em>
      </CabeceraPagina>
      <section className="panel panel-mist">
        <div className="panel-inner">
                <div className="tabla-wrap">
                  <table className="tabla">
                    <thead>
                      <tr>
                        <th scope="col">Curso</th>
                        <th scope="col">Para</th>
                        <th scope="col">Días y hora (Lima)</th>
                        <th scope="col">Fechas</th>
                        <th scope="col">Curso completo</th>
                        <th scope="col">
                          <span className="sr">Inscripción</span>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {filas.map(({ curso, grupo }) => (
                        <tr key={grupo.id}>
                          <td>
                            <Link href={`/cursos/${curso.slug}/`}>{curso.nombre}</Link>
                          </td>
                          <td>{NOMBRE_PUBLICO[curso.publico]}</td>
                          <td>
                            {textoDias(grupo.dias)}
                            <br />
                            <span className="blando">
                              {grupo.horaInicio} a {grupo.horaFin}
                            </span>
                          </td>
                          <td>
                            {fechaLarga(grupo.inicio)} al {fechaLarga(grupo.fin)}
                          </td>
                          <td>{formatoPrecio(grupo.plan.pagoCompleto, grupo.plan.moneda)}</td>
                          <td>
                            {grupo.aceptaInscripciones ? (
                              <Link href={`/inscripcion/?curso=${curso.slug}&grupo=${encodeURIComponent(grupo.id)}`}>Inscribirme</Link>
                            ) : (
                              <span className="blando">Sin cupos</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
        </div>
      </section>
      <section className="panel panel-paper">
        <div className="panel-inner">
          <div className="cabeza-seccion">
            <h2 className="headline">
              Precios de <em>apertura</em>
            </h2>
            <p className="lead blando">Por mes y sin matrícula. Pagando todo el curso de una vez, 10 % menos.</p>
          </div>
          <div className="rejilla-3">
            {PRECIOS.map(([t, d]) => (
              <div key={t} className="card">
                <h3>{t}</h3>
                <p className="blando">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
