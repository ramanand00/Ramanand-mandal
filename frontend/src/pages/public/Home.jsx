import Navbar from "../../components/Navbar";

const Home = () => (
  <>
    <Navbar />
    <section className="h-screen flex flex-col justify-center items-center bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
      <h1 className="text-5xl font-bold">Hi, I'm Ramanand 👋</h1>
      <p className="mt-4 text-xl">Full Stack Developer | MERN | React</p>
    </section>
  </>
);

export default Home;
