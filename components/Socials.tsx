import { FaSoundcloud, FaFacebookF, FaInstagram, FaLinkedinIn, FaEnvelope } from "react-icons/fa";

export default function Socials() {
    const socials = [
        { name: "SoundCloud", url: "https://soundcloud.com/knav3lt", color: "hover:bg-[#ff5500]", icon: <FaSoundcloud /> },
        { name: "Facebook", url: "https://www.facebook.com/kestutis.knave", color: "hover:bg-[#1877f2]", icon: <FaFacebookF /> },
        { name: "Instagram", url: "https://www.instagram.com/knav317/", color: "hover:bg-[#e4405f]", icon: <FaInstagram /> },
        { name: "LinkedIn", url: "https://www.linkedin.com/in/kestutis-parfionovas-b77499216/", color: "hover:bg-[#0077b5]", icon: <FaLinkedinIn /> },
        { name: "Email", url: "mailto:knavelt@gmail.com", color: "hover:bg-[#EA4335]", icon: <FaEnvelope /> },
    ];

    return (
        <div className="relative z-20 bg-[#121212] py-24 px-4 border-t border-white/5">
            <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-12">Connect</h2>

                <div className="flex flex-col md:flex-row gap-4 justify-center flex-wrap">
                    {socials.map((social) => (
                        <a
                            key={social.name}
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`flex items-center justify-center gap-4 w-full md:w-auto px-10 py-6 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm text-white font-medium transition-all duration-300 ${social.color} hover:border-transparent hover:scale-105 active:scale-95`}
                        >
                            <span className="text-3xl">{social.icon}</span>
                            <span className="text-xl font-bold">{social.name}</span>
                        </a>
                    ))}
                </div>
            </div>
        </div>
    );
}
