import { FaTimes } from "react-icons/fa";
import { useGlobalContext } from "../../context/context";

const SlideMenu = ({ data }) => {
  const { isActive, setIsActive } = useGlobalContext();

  return (
    <div>
      <div
        className={`${
          isActive ? "translate-x-0" : "-translate-x-full"
        } absolute shadow-2xl h-screen duration-700 top-0 left-0 md:w-1/3 w-1/2 bg-black/90`}
      >
        <div className="grid w-full pr-2 mt-7 place-items-end">
          <button
            onClick={() => setIsActive(false)}
            className="p-1 text-3xl bg-red-600"
          >
            <FaTimes />
          </button>
        </div>

        <ul className="pl-4 mt-10 space-y-4 font-bold uppercase">
          {data.map((section) => (
            <li key={section.id}>
              <span className="hover:text-red-500">
                <a
                  onClick={() => setIsActive(false)}
                  href={`#${section.id}`}
                >
                  {section.title}
                </a>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default SlideMenu;