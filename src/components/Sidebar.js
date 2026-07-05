function Sidebar({ data, answers, visited }) {
  return (
    <div className="sidebar">
      {data.map((item, index) => {
        let color = "";

        if (visited[index]) {
          if (answers[index] !== undefined) {
            color = "blue";
          } else {
            color = "red";
          }
        }

        return (
          <div key={item.id} className={`circle ${color}`}>
            {item.id}
          </div>
        );
      })}
    </div>
  );
}

export default Sidebar;