import { useEffect, useRef, useState } from 'react';
import { collections, collectionOrder } from './data/products';

const wrap = (index, length) => ((index % length) + length) % length;

function AssetImage({ src, alt, className = '', children }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);
  return (
    <div className={'asset-shell ' + className}>
      {!failed && <img src={src} alt={alt} onError={() => setFailed(true)} />}
      {failed && <div className="asset-fallback" aria-hidden="true"><span>BST</span></div>}
      {children}
    </div>
  );
}

function ArrowIcon({ left = false }) {
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ transform: left ? 'rotate(180deg)' : undefined }}><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function FeaturedCard({ product }) {
  return (
    <section className="featured-card" aria-live="polite" aria-label="Selected shirt">
      <AssetImage src={product.image} alt={product.name + ' shirt artwork'} className="featured-art" />
      <div className="featured-copy" key={product.id}>
        <h1>{product.name}</h1>
        <p>{product.description}</p>
      </div>
      <div className="featured-action">
        <strong>${product.price.toFixed(2)}</strong>
        <a className="shop-link" href={product.shopifyUrl} aria-label={'Shop ' + product.name + ' on Blank Slate Threads'}>Shop Now</a>
      </div>
    </section>
  );
}

export default function App() {
  const [collectionKey, setCollectionKey] = useState('cowboy');
  const [model, setModel] = useState('male');
  const [index, setIndex] = useState(0);
  const [isSceneVisible, setSceneVisible] = useState(true);
  const touchStart = useRef(null);
  const transitionTimer = useRef(null);

  const collection = collections[collectionKey];
  const products = collection.products;
  const product = products[index];

  function selectProduct(next, key = collectionKey) {
    const length = collections[key].products.length;
    const safeIndex = wrap(next, length);
    if (key === collectionKey && safeIndex === index) return;
    clearTimeout(transitionTimer.current);
    setSceneVisible(false);
    transitionTimer.current = setTimeout(() => {
      setCollectionKey(key);
      setIndex(safeIndex);
      setSceneVisible(true);
    }, 140);
  }

  function changeModel(nextModel) {
    if (nextModel === model) return;
    setSceneVisible(false);
    clearTimeout(transitionTimer.current);
    transitionTimer.current = setTimeout(() => {
      setModel(nextModel);
      setSceneVisible(true);
    }, 140);
  }

  useEffect(() => {
    const onKey = (event) => {
      const tag = document.activeElement?.tagName?.toLowerCase();
      if (['input', 'textarea', 'select'].includes(tag)) return;
      if (event.key === 'ArrowRight') selectProduct(index + 1);
      if (event.key === 'ArrowLeft') selectProduct(index - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, collectionKey]);

  useEffect(() => () => clearTimeout(transitionTimer.current), []);

  const stageCard = (offset) => {
    const itemIndex = wrap(index + offset, products.length);
    const item = products[itemIndex];
    const distance = Math.abs(offset);
    return (
      <button key={offset + '-' + item.id} type="button"
        className={'side-card side-card--' + distance + (offset < 0 ? ' side-card--left' : ' side-card--right')}
        onClick={() => selectProduct(itemIndex)}
        aria-label={'Select ' + item.name}>
        <AssetImage src={item.image} alt="" className="side-card__image" />
        <span className="side-card__label">{item.name}</span>
        <span className="side-card__price">${item.price.toFixed(2)}</span>
      </button>
    );
  };

  return (
    <div className="app">
      <header className="brand-header">
        <a className="brand-mark" href="https://blankslatethreads.com" aria-label="Blank Slate Threads home">BLANK<span>SLATE</span>THREADS</a>
      </header>

      <main className="experience" onTouchStart={(e) => { touchStart.current = e.touches[0]?.clientX ?? null; }}
        onTouchEnd={(e) => {
          if (touchStart.current == null) return;
          const diff = e.changedTouches[0]?.clientX - touchStart.current;
          touchStart.current = null;
          if (Math.abs(diff) >= 55) selectProduct(index + (diff < 0 ? 1 : -1));
        }}>
        <div className="scene-backdrop" aria-hidden="true">
          <AssetImage key={product.id + model} src={product.scenes[model]} alt="" className={'scene-image ' + (isSceneVisible ? 'is-visible' : '')} />
          <div className="scene-shade" />
        </div>

        <nav className="nav-shell" aria-label="Browse shirts">
          <fieldset className="model-selector">
            <legend className="sr-only">Choose model</legend>
            {['male', 'female'].map((choice) => (
              <label key={choice}><input type="radio" name="model" value={choice} checked={model === choice}
                onChange={() => changeModel(choice)} /><span>{choice === 'male' ? 'Male' : 'Female'}</span></label>
            ))}
          </fieldset>
          <div className="collection-nav" role="group" aria-label="Collections">
            {collectionOrder.map((key) => (
              <button key={key} type="button" className={'collection-pill ' + (key === collectionKey ? 'is-active' : '')}
                aria-pressed={key === collectionKey} onClick={() => selectProduct(0, key)}>
                {collections[key].label}
              </button>
            ))}
          </div>
        </nav>

        <div className="gallery" aria-label="Product selection carousel">
          <button className="gallery-arrow gallery-arrow--prev" type="button" onClick={() => selectProduct(index - 1)} aria-label="Previous shirt"><ArrowIcon left /></button>
          <div className="side-stack side-stack--left">{[-3, -2, -1].map(stageCard)}</div>
          <div className="center-space" aria-hidden="true" />
          <div className="side-stack side-stack--right">{[1, 2, 3].map(stageCard)}</div>
          <button className="gallery-arrow gallery-arrow--next" type="button" onClick={() => selectProduct(index + 1)} aria-label="Next shirt"><ArrowIcon /></button>
        </div>
        <div className="mobile-status"><span>{index + 1} / {products.length}</span><span>Swipe to explore</span></div>

        <div className="featured-position" key={product.id}>
          <FeaturedCard product={product} />
        </div>
      </main>
    </div>
  );
}
