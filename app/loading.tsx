/**
 * Route loading state: full-screen dark, with the brand's red square
 * scaling up in steps. Pure CSS (no client JS), always dark whatever the
 * theme. Styles: .att-loader in globals.css.
 */
export default function Loading() {
  return (
    <div className="att-loader" role="status" aria-live="polite">
      <span className="att-loader-square" aria-hidden="true" />
      <span className="sr-only">Loading</span>
    </div>
  );
}
