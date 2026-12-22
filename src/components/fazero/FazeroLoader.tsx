import "./fazero-loader.css";

type FazeroLoaderProps = {
  label?: string;
};

export function FazeroLoader({
  label = "Loading content",
}: FazeroLoaderProps) {
  return (
    <div
      className="fazero-loader"
      role="status"
      aria-label={label}
    >
      <div className="fazero-loader__visual">
        {/* Rotating circular loading indicator */}
        <svg
          className="fazero-loader__ring"
          viewBox="0 0 88 88"
          aria-hidden="true"
        >
          <circle
            className="fazero-loader__track"
            cx="44"
            cy="44"
            r="37"
          />

          <circle
            className="fazero-loader__arc"
            cx="44"
            cy="44"
            r="37"
          />
        </svg>

        {/* Fazero brand monogram */}
        <div className="fazero-loader__logo">
          F
        </div>
      </div>
    </div>
  );
}