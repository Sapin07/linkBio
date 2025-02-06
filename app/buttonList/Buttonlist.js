import "./ButtonList.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faSteam, faDiscord, faInstagram, faLinkedin } from "@fortawesome/free-brands-svg-icons";

export default function ButtonList() {
    const redes = [
        {
            name: "GitHub",
            icon: faGithub, 
            nickname: "Sapin07",
            link: "https://github.com/Sapin07"
        },
        {
            name: "Insta",
            icon: faInstagram,
            nickname: "v__cunha",
            link: "https://instagram.com/v__cunha?igsh=dGEwaGU0bWowOWJh"
        },
        {
          name: "linkedin",
          icon: faLinkedin,
          nickname: "Vinicius Cunha",
          link: "https://linkedin.com/in/vcunhadev"  
        },
        {
            name: "Steam",
            icon: faSteam,
            nickname: "Sapin",
            link: "https://steamcommunity.com/id/lilsapin/"
        },
        {
            name: "Discord",
            icon: faDiscord,
            nickname: "sapin__",
            link: "https://discord.com/users/698346029619347457"
        }
    ];

    return (
        <ul>
            {redes.map(button => (
                <li key={button.name}>
                    <a href={button.link} className="list-btn">
                        <FontAwesomeIcon className="FontAwesomeIcon" icon={button.icon}  />
                        <p>{button.nickname}</p>
                    </a>
                </li>
            ))}
        </ul>
    );
}


