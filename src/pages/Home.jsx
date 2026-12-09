import AchievementList from '../components/AchievementList';
import StatBox from '../components/StatBox';
import { skills, achievements } from '../data/profile';

const Home = ({ name }) => (
  <>
    <section className="hero">
      <h1>Hi, I'm <span>{name}</span></h1>
      <p>
        2nd-year IT student at Asia Pacific College, looking for an OJT placement in Makati.
        I build responsive web apps with React, and I play to win.
      </p>
      <ul className="skills">
        {skills.map((s) => <li key={s}>{s}</li>)}
      </ul>

      <div className="stats">
        <StatBox label="Year level" value="2nd" highlight />
        <StatBox label="Achievements" value={achievements.length} />
        <StatBox label="Skills" value={skills.length} />
      </div>
    </section>

    <AchievementList />
  </>
);

export default Home;