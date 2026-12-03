import { INFO } from '../data/konoha';

export function Pie() {
  return (
    <footer className="pie">
      <div className="contenedor">
        <div className="pie__sup">
          <div className="pie__marca">
            <span className="pie__wordmark">Konoha</span>
            <span className="pie__filete" aria-hidden="true" />
            <span className="pie__sub">
              <span className="eyebrow secundario">Ramen &amp; Sushi</span>
              <span className="jp-mark solo-escritorio" lang="ja">木ノ葉</span>
            </span>
          </div>
          <div className="pie__col">
            <p className="eyebrow">Visita</p>
            <a href={INFO.maps} target="_blank" rel="noopener" className="pie__link">{INFO.direccionCompleta}</a>
          </div>
          <div className="pie__col">
            <p className="eyebrow">Pedidos</p>
            <a href={INFO.telHref} className="pie__link">{INFO.telVisible}</a>
          </div>
          <div className="pie__col">
            <p className="eyebrow">Redes</p>
            <a href={INFO.instagram} target="_blank" rel="noopener" className="pie__link">Instagram {INFO.usuario}</a>
            <a href={INFO.tiktok} target="_blank" rel="noopener" className="pie__link">TikTok {INFO.usuario}</a>
            <a href={INFO.facebook} target="_blank" rel="noopener" className="pie__link">Facebook Konoha Ramen &amp; Sushi</a>
          </div>
        </div>
        <div className="pie__inf">
          <p className="caption">Fotos: publicaciones públicas de Instagram y TikTok {INFO.usuario}</p>
          <p className="caption pie__credito">Demo de diseño por <a href="https://frank-abanto.pages.dev/" target="_blank" rel="noopener">abanto.dev</a> · no es el sitio oficial</p>
        </div>
      </div>
    </footer>
  );
}
