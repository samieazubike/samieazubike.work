import XIcon from "@mui/icons-material/X";
import { GithubIcon, LinkedinIcon, MailIcon } from "lucide-react";

export const social = [
	{
		url: "https://github.com/samieazubike",
		icon: GithubIcon,
	},
	{
		url: "https://x.com/samieazubike",
		icon: XIcon,
	},
	{
		url: "https://www.linkedin.com/in/samieazubike/",
		icon: LinkedinIcon,
	},
	{
		url: "mailto:samieazubike@gmail.com",
		icon: MailIcon,
	},
];

export type SocialType = typeof social;
