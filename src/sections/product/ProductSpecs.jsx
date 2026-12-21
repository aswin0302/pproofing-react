import Reveal from '../../components/Reveal'
import SectionHeading from '../../components/SectionHeading'
import './ProductSpecs.css'

/**
 * Technical specifications table (and optional colour list).
 * Rows come straight from the published product page; nothing is derived here.
 * On small screens each row becomes a stacked block, with the column name
 * shown beside each value (via data-label), so the table never scrolls sideways.
 */
function ProductSpecs({ specs, colours }) {
  const hasTable = specs && specs.rows.length > 0
  const hasColours = colours && colours.length > 0
  if (!hasTable && !hasColours) return null

  const [firstColumn, ...valueColumns] = specs?.columns ?? []

  return (
    <section className="detail-section" aria-labelledby="specs-title">
      <div className="container">
        <Reveal>
          <SectionHeading id="specs-title" eyebrow="Specifications" title="Technical Specifications" />
        </Reveal>

        {hasTable && (
          <Reveal className="specs__wrap" delay={0.05}>
            <table className="specs-table">
              <thead>
                <tr>
                  <th scope="col">{firstColumn}</th>
                  {valueColumns.map((column) => (
                    <th key={column} scope="col">
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {specs.rows.map(([label, ...values]) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    {values.map((value, index) => (
                      <td key={valueColumns[index]} data-label={valueColumns.length > 1 ? valueColumns[index] : undefined}>
                        {value}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        )}

        {hasColours && (
          <Reveal className="colours" delay={0.1}>
            <h3 className="colours__title">Available Colours</h3>
            <ul className="colours__list" role="list">
              {colours.map((colour) => (
                <li key={colour}>{colour}</li>
              ))}
            </ul>
          </Reveal>
        )}
      </div>
    </section>
  )
}

export default ProductSpecs
