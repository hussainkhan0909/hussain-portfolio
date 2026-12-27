import {Github, Linkedin, Mail, Youtube} from 'lucide-react';

const links = [
  ['GitHub', 'https://github.com/hussainkhan0909', Github],
  ['LinkedIn', 'https://linkedin.com/in/hussain-khan-28a98339a', Linkedin],
  ['YouTube', 'https://youtube.com/@hussainkhan-g7z1u', Youtube],
  ['Email', 'mailto:hk83300730@gmail.com', Mail],
];

export default function Social({className}) {
  return (
    <div className={className}>
      {links.map(([name, url, Icon]) => (
        <a key={name} href={url} target="_blank" rel="noreferrer" aria-label={name} title={name}
          className="transition hover:-translate-y-1 hover:text-brand">
          <Icon size={22} />
        </a>
      ))}
    </div>
  );
}