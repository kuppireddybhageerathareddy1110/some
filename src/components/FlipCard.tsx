type FlipCardProps = {
  image: string;
  name: string;
  desc: string;
  backTitle: string;
  backDesc: string;
  onClick?: () => void;
};

export default function FlipCard({
  image,
  name,
  desc,
  backTitle,
  backDesc,
  onClick,
}: FlipCardProps) {
  return (
    <div className="flip-card reveal" onClick={onClick}>
      <div className="flip-inner">
        <div className="flip-front">
          <img
            src={image}
            alt={name}
            className="module-img"
            onError={(event) => {
              event.currentTarget.src = '/images/menu.svg';
            }}
          />
          <div className="module-name">{name}</div>
          <div className="module-desc">{desc}</div>
        </div>
        <div className="flip-back">
          <div className="flip-back-title">{backTitle}</div>
          <div className="flip-back-desc">{backDesc}</div>
          <button className="flip-back-btn">Explore</button>
        </div>
      </div>
    </div>
  );
}
