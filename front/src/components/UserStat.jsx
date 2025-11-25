function UserStat({ title, count }) {
  return (
    <>
      <ul className="user-stat-list">
        <li className="user-stat-item">
          <span className="user-stat-label">{title}</span>
          <span className="user-stat-value">{count} 건</span>
        </li>
      </ul>
    </>
  )
}
export default UserStat;