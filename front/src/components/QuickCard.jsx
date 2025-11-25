import { useNavigate } from "react-router-dom";

function QuickCard({ icon, title, desc, to}) {

  const navigate = useNavigate();

  const handleClick = () => {
    if (!to) return;
    navigate(to);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleClick();
    }
  };

  return (
    <>
      <div
        className="quick-card"
        onClick={handleClick}
        role="button"
        tabIndex={0}
        onKeyDown={handleKeyDown}
      >
        <div className="quick-icon">{icon}</div>
        <div className="quick-title">{title}</div>
        <p className="quick-desc">
          {desc}
        </p>
      </div>
    </>
  );
}

export default QuickCard;