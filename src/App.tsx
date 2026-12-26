import { useEffect } from 'react';
import { Cabecera } from './components/Cabecera';
import { Armador } from './components/Armador';
import { Carta } from './components/Carta';
import { Hero } from './components/Hero';
import { Manifiesto } from './components/Manifiesto';
import { Pie } from './components/Pie';
import { Ambiente, Cumple, Pedido, Ubicacion } from './components/Secciones';
import { Boton } from './components/ui';
import { INFO } from './data/konoha';
import { abrirEnlace } from './lib/enlace';
import { initMotion } from './lib/motion';

export function App() {
  useEffect(() => initMotion(), []);
  useEffect(() => abrirEnlace(), []);

  return (
    <div id="inicio">
      <a className="skip" href="#carta">Saltar a la carta</a>
      <div className="franja-demo" role="note">
        Demo de diseño por <a href="https://frank-abanto.pages.dev/" target="_blank" rel="noopener">abanto.dev</a> · no es el sitio oficial
      </div>
      <Cabecera />
      <main>
        <Hero />
        <Manifiesto />
        <Carta />
        <Armador />
        <Ambiente />
        <Cumple />
        <Pedido />
        <Ubicacion />
      </main>
      <Pie />
      <div className="cta-fijo">
        <Boton href={INFO.telHref} bloque>
          Pedir por teléfono
        </Boton>
      </div>
    </div>
  );
}

export default App;
