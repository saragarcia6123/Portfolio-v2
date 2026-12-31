import { type TypeSocialLink } from "../../data/socials";

export default function SocialsBottom({ socials }: { socials: TypeSocialLink[] }) {
    return <div className="flex gap-8 justify-center md:hidden">
        {socials.map((social: TypeSocialLink) => (
            <a href={social.url} target="_blank" key={`${social.name}-bottom`}>
                <social.icon size={32} className="hover:cursor-pointer hover:text-[var(--primary)]" />
            </a>
        ))}
    </div>
}