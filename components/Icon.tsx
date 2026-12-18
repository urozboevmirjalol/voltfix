import { ICONS, type CatId } from "@/lib/data";

export default function Icon({ name, style }: { name: CatId; style?: React.CSSProperties }) {
  return <svg viewBox="0 0 24 24" style={style} dangerouslySetInnerHTML={{ __html: ICONS[name] }} />;
}
