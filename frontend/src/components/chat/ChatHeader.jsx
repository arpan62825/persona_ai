import { IoIosArrowBack } from "react-icons/io";
import hitesh from "../../assets/hitesh.avif";
const ChatHeader = () => {
  return (
    <div className="chat-header flex w-dvw border-l ml-80 ">
      <div className="icon-wrapper">
        <IoIosArrowBack />
      </div>
      <div className="chat-persona-header">
        <div className="profile-wrapper">
          <img src={hitesh} alt="hitesh" className="size-10 rounded-full" />
        </div>
        <div className="description-wrapper">
          <p className="name">Hitesh Choudhary</p>
          <p className="about">Hanji boliye kya dikkat hai.</p>
        </div>
      </div>
    </div>
  );
};

export default ChatHeader;
