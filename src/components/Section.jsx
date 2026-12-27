export default function Section({id,title,children}){
  return <section id={id} className="py-16"><h2 className="mb-8 text-3xl font-extrabold">{title}</h2>{children}</section>;
}
