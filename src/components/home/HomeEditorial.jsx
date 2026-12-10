import { Link } from 'react-router-dom'
import ScrollExpand from '../reactbits/ScrollExpand'
import { ArrowUpRight } from '../Icons'
import { publicUrl } from '../../lib/publicUrl'
import './HomeEditorial.css'

function HomeEditorial() {
  return (
    <section className="editorial" aria-label="Nuestra mirada sobre los espacios">
      <ScrollExpand
        useWindowScroll
        src={publicUrl('/images/piso-salon.jpg')}
        alt="Interior luminoso de una vivienda con ambientes amplios"
        startWidth={66}
        startHeight={62}
        startRadius={20}
        endRadius={0}
        mediaZoom={1.18}
        scrollDistance={0.8}
        holdDistance={0.05}
        smoothing={0.12}
        overlayScrim={0.68}
      >
        <div className="editorial__overlay">
          <span className="eyebrow">04 — Mirada</span>
          <h2>
            La luz también es parte del <em>plano</em>.
          </h2>
          <p>
            Antes de mostrar una casa, la recorremos a distintas horas. Lo que se
            ve en una foto no siempre es lo que se siente al entrar.
          </p>
          <Link className="editorial__link" to="/propiedades">
            Ver propiedades
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </ScrollExpand>
    </section>
  )
}

export default HomeEditorial
