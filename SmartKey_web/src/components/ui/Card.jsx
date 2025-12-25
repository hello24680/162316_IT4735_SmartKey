const Card = ({ title, children, actions }) => {
  return (
    <div className="card bg-base-100 shadow-xl">
      {title && (
        <div className="card-body">
          <h2 className="card-title mb-4 text-2xl">{title}</h2>
          <div className="space-y-4">{children}</div>
          {actions && <div className="card-actions justify-end mt-4">{actions}</div>}
        </div>
      )}
      {!title && <div className="card-body">{children}</div>}
    </div>
  );
};

export default Card;
