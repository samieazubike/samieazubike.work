import XIcon from "@mui/icons-material/X";
import {GithubIcon, LinkedinIcon, MailIcon, YoutubeIcon} from "lucide-react";

export const social = [
	{
		url: "https://github.com/samieazubike",
		icon: GithubIcon,
		name: "GitHub",
	},
	{
		url: "https://x.com/samieazubike",
		icon: XIcon,
		name: "X (Twitter)",
	},
	{
		url: "https://www.linkedin.com/in/samieazubike/",
		icon: LinkedinIcon,
		name: "LinkedIn",
	},
	{
		url: "https://youtube.com/@samieazubike",
		icon: YoutubeIcon,
		name: "YouTube",
	},
	{
		url: "mailto:samieazubike@gmail.com",
		icon: MailIcon,
		name: "Email",
	},
];

export type SocialType = typeof social;
