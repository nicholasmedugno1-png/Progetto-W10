import { Button } from "react-bootstrap";

function FavoriteButton({
  cityName,
  favorites = [],
  onToggleFavorite,
  text,
  variant,
  size = "sm",
  className = "",
}) {
  if (!cityName || !onToggleFavorite) return null;

  const isFavorite = favorites.some(
    (fav) => fav.toLowerCase() === cityName.toLowerCase()
  );

  const label = isFavorite
    ? `Rimuovi ${cityName} dai preferiti`
    : `Aggiungi ${cityName} ai preferiti`;

  const resolvedVariant =
    variant || (isFavorite ? "warning" : "outline-warning");

  const handleClick = (e) => {
    e.stopPropagation();
    onToggleFavorite(cityName);
  };

  return (
    <Button
      type="button"
      variant={resolvedVariant}
      size={size}
      aria-label={label}
      title={label}
      onClick={handleClick}
      className={className}
    >
      {text}
    </Button>
  );
}

export default FavoriteButton;