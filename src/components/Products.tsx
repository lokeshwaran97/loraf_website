import { Link } from 'react-router-dom'
import { products } from '../data/products'
import { DashboardMock } from './KalamMocks'
import { Reveal } from './Reveal'

export function Products() {
  return (
    <section className="products section" id="products">
      <div className="container">
        <div className="section__header">
          <span className="section__tag">What We Build</span>
          <h2 className="section__title">Our Products</h2>
          <p className="section__desc">
            Intelligent systems that bring automation, robotics, computer vision and business
            software into real operations.
          </p>
        </div>

        <div className="products__list">
          {products.map((product) => (
            <Reveal key={product.id} as="article" className="product-feature">
              <div className="product-feature__copy">
                {product.logo ? (
                  <img
                    src={product.logo.src}
                    alt={product.logo.alt}
                    className="product-feature__logo"
                    width={1542}
                    height={520}
                    loading="lazy"
                  />
                ) : null}
                <h3>{product.title}</h3>
                <p>{product.description}</p>
                <ul className="product-feature__list">
                  {product.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                {product.link ? (
                  <div className="product-feature__actions">
                    <Link to={product.link.href} className="btn btn--primary">
                      {product.link.label}
                    </Link>
                  </div>
                ) : null}
                {product.videoUrl ? (
                  <a
                    href={product.videoUrl}
                    className="btn btn--primary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Watch on YouTube
                  </a>
                ) : null}
              </div>
              <div className="product-feature__media">
                {product.mock === 'kalam-dashboard' ? <DashboardMock compact /> : null}
                {product.videoId ? (
                  <div className="product-feature__video">
                    <iframe
                      src={`https://www.youtube.com/embed/${product.videoId}`}
                      title={product.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      loading="lazy"
                    />
                  </div>
                ) : null}
                {product.images?.length ? (
                  <div className="product-feature__gallery">
                    {product.images.map((image) => (
                      <figure key={image.src} className="product-feature__shot">
                        <img src={image.src} alt={image.alt} loading="lazy" />
                      </figure>
                    ))}
                  </div>
                ) : null}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
