function TechIcon({ icon, color, name }) {
  const url = `https://cdn.simpleicons.org/${icon}`;

  return (
    <img
      src={url}
      alt={name}
      title={name}
      width={28}
      height={28}
      style={{
        filter: `drop-shadow(0 0 6px ${color}55)`,
      }}
      onError={(e) => {
        e.currentTarget.style.display = "none";
        e.currentTarget.nextSibling.style.display = "flex";
      }}
    />
  );
}

export default TechIcon;
