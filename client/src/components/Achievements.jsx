const achievements = [
  {
    title: "Community Choice Winner, DX Ray Hackathon 2026",
    detail: "Won the Community Choice award ($300) for project Incisco, organised by Hackathon Raptors.",
  },
  {
    title: "Best X-Ray Effect, DX Ray Hackathon 2026",
    detail: "Certificate of Excellence in a 72-hour hackathon with 38 teams.",
  },
  {
    title: "Alpha (DSA with Java), Apna College",
    detail: "Completed a full course on Data Structures and Algorithms in Java.",
  },
];

function Achievements() {
  return (
    <section id="achievements">
      <h2 className="section-title">Achievements</h2>
      <div className="achievement-list">
        {achievements.map((a) => (
          <div className="achievement-card" key={a.title}>
            <h3>🏆 {a.title}</h3>
            <p>{a.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Achievements;