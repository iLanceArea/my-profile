import AchievementList from '../components/AchievementList';
import { skills } from '../data/profile';

const Home = ({ name }) => (
  <>
    <section className="hero">
      <h1>Hi, I'm <span>{name}</span></h1>
      <p>
        2nd-year IT student at Asia Pacific College, looking for an OJT placement in Makati.
        I build responsive web apps with React, and I play to win. {/* Edit this intro */}
      </p>
      <ul className="skills">
        {skills.map((s) => <li key={s}>{s}</li>)}
      </ul>
    </section>

    <AchievementList />
  </>
);

export default Home;