const Card = ({ user }) => {
  return (
    <div className="card">
      <img src={user.avatar_url} alt="profile" />
      <h2>{user.login}</h2>
      <p>{user.email ? user.email : "Email not public"}</p>
      <a href={user.html_url} target="_blank" rel="noreferrer">
        View Profile
      </a>
    </div>
  );
};

export default Card;

