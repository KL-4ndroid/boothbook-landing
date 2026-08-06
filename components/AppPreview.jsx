import Image from 'next/image';

export default function AppPreview({
  src,
  alt,
  caption,
  mobile = false,
}) {
  return (
    <figure className={mobile ? 'product-figure product-figure-mobile' : 'product-figure'}>
      <div className="product-window">
        <div className="window-bar" aria-hidden="true">
          <span /><span /><span />
          <p>Féria｜出攤筆記</p>
        </div>
        <div className="product-shot">
          <Image src={src} alt={alt} fill sizes="(max-width: 980px) 100vw, 62vw" />
        </div>
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
