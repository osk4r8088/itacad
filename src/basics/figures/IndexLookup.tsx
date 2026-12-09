import { useState } from 'react';
import { t } from '../../i18n/lang';
import { KEYS_PER_PAGE, ROWS_PER_PAGE, SIZES, formatCount, lookupPages, scanPages, treeLevels } from './index-math';

/** A full table scan against an index lookup, counted in pages read, for a chosen table size. */
export default function IndexLookup() {
  const [at, setAt] = useState(4);
  const rows = SIZES[at];
  const scan = scanPages(rows);
  const lookup = lookupPages(rows);
  const levels = treeLevels(rows);
  // Bars on a logarithmic scale; otherwise the lookup would be invisible.
  const scale = (pages: number) => `${Math.max(2, (Math.log10(pages + 1) / Math.log10(scanPages(SIZES[SIZES.length - 1]) + 1)) * 100)}%`;

  return (
    <div className="idx-figure">
      <label className="idx-input">
        <span>{t('Rows in the table: {n}', { n: formatCount(rows) })}</span>
        <input type="range" min={0} max={SIZES.length - 1} value={at} onChange={(e) => setAt(Number(e.target.value))} />
      </label>
      <div className="idx-bars" aria-live="polite">
        <div className="idx-row">
          <span className="idx-name">{t('Full table scan')}</span>
          <span className="idx-track">
            <span className="idx-bar kind-scan" style={{ width: scale(scan) }} />
          </span>
          <span className="idx-count">{scan === 1 ? t('1 page') : t('{n} pages', { n: formatCount(scan) })}</span>
        </div>
        <div className="idx-row">
          <span className="idx-name">{t('Index lookup')}</span>
          <span className="idx-track">
            <span className="idx-bar kind-index" style={{ width: scale(lookup) }} />
          </span>
          <span className="idx-count">{t('{n} pages', { n: lookup })}</span>
        </div>
      </div>
      <p className="idx-about">
        {scan <= lookup ? (
          <>
            {scan === 1
              ? t('The whole table fits into 1 page, so reading it directly is as cheap as going through the index ({lookup} pages), or cheaper.', { lookup })
              : t('The whole table fits into {n} pages, so reading it directly is as cheap as going through the index ({lookup} pages), or cheaper.', { n: formatCount(scan), lookup })}{' '}
            {t('For small tables a database ignores its indexes for exactly this reason.')}
          </>
        ) : (
          <>
            {t('The scan reads all {n} pages of the table.', { n: formatCount(scan) })}{' '}
            {levels === 1
              ? t('The lookup walks 1 level of the B-tree and then reads the one table page with the row: {lookup} pages, about', { lookup })
              : t('The lookup walks {levels} levels of the B-tree and then reads the one table page with the row: {lookup} pages, about', { levels, lookup })}{' '}
            <strong>{t('{n} times', { n: formatCount(Math.round(scan / lookup)) })}</strong> {t('fewer.')} {t('Ten times more rows mean ten times more work for the scan and at most one more level for the index.')}
          </>
        )}
      </p>
      <p className="idx-note">
        {t('Assumed for this picture: {rows} rows per table page, {keys} keys per index page, one matching row. The bars use a logarithmic scale. Real numbers depend on the row size, the database and how much is already in memory.', { rows: ROWS_PER_PAGE, keys: KEYS_PER_PAGE })}
      </p>
    </div>
  );
}
