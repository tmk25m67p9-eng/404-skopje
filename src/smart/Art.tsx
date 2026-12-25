/** Small original line drawings for the tool cards: one shape family, black line, blue fill. */
const ART: Record<string, JSX.Element> = {
  prashaj: <><rect x="22" y="26" width="76" height="54" rx="6" className="f-white" /><path d="M22 32l38 28 38-28" /><circle cx="92" cy="28" r="15" className="f-blue" /><path className="s-white" d="M86 28l5 5 8-10" /></>,
  dokumenti: <><path d="M32 14h40l18 18v60H32z" className="f-white" /><path d="M72 14v18h18" /><path d="M42 44h30M42 55h38M42 66h24" /><circle cx="78" cy="72" r="15" className="f-blue" /><path d="M89 83l12 12" /></>,
  sednici: <><rect x="18" y="22" width="84" height="56" rx="6" className="f-white" /><path d="M50 38l24 12-24 12z" className="f-blue" /><path d="M28 90h64" /></>,
  popravi: <><path d="M60 12c-18 0-30 13-30 30 0 22 30 52 30 52s30-30 30-52c0-17-12-30-30-30z" className="f-white" /><circle cx="60" cy="42" r="14" className="f-blue" /><path className="s-white" d="M60 35v8M60 49v.5" /></>,
  budzet: <><circle cx="60" cy="52" r="38" className="f-white" /><path d="M60 14a38 38 0 0 1 36 50L60 52z" className="f-blue" /><path d="M60 14v38l36 12M60 52L34 80" /></>,
  hartija: <><rect x="24" y="30" width="46" height="62" rx="5" className="f-white" /><rect x="46" y="14" width="50" height="62" rx="5" className="f-white" /><path d="M56 30h30M56 41h30M56 52h18" /><circle cx="92" cy="80" r="14" className="f-blue" /><path className="s-white" d="M92 72v8l6 4" /></>,
  sovet: <><path d="M20 38l40-22 40 22z" className="f-blue" /><path d="M28 44v36M48 44v36M72 44v36M92 44v36M18 86h84M24 94h72" /></>,
  vesti: <><path d="M34 70c0-4 6-8 6-26 0-12 9-22 20-22s20 10 20 22c0 18 6 22 6 26z" className="f-white" /><path d="M52 80c2 8 14 8 16 0" /><circle cx="84" cy="30" r="13" className="f-blue" /></>,
  skrieno: <><rect x="16" y="20" width="88" height="66" rx="6" className="f-white" /><path d="M16 36h88" /><path d="M46 50L34 61l12 11M74 50l12 11-12 11" /><circle cx="60" cy="61" r="11" className="f-blue" /></>,
  citac: <><rect x="18" y="20" width="66" height="62" rx="6" className="f-white" /><path d="M18 70l20-22 14 14 10-8 22 20" /><circle cx="62" cy="36" r="6" /><circle cx="90" cy="74" r="17" className="f-blue" /><path className="s-white" d="M84 71v7h4l6 5V66l-6 5z" /></>,
  izvestaj: <><rect x="18" y="20" width="84" height="60" rx="6" className="f-white" /><path d="M18 34h84" /><path d="M34 66V54M50 66V46M66 66V58" /><circle cx="86" cy="62" r="12" className="f-blue" /><path d="M44 92h32M60 80v12" /></>,
}
export function Art({ id }: { id: string }) {
  return <svg className="sm-art" viewBox="0 0 120 108" aria-hidden="true">{ART[id] ?? ART.dokumenti}</svg>
}
