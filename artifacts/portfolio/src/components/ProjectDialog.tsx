import type { ReactNode } from "react";
import { ExternalLink } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { projectDetails } from "@/lib/projectDetails";

export interface DialogProject {
  /** Key into projectDetails */
  id: string;
  title: string;
  demo: string | null;
  github: string | null;
  screenshotUrl: string | null;
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h4 className="text-xs font-mono tracking-widest uppercase mb-2" style={{ color: "var(--ac-2)" }}>{title}</h4>
      {children}
    </section>
  );
}

export function ProjectDialog({ project, onClose }: { project: DialogProject | null; onClose: () => void }) {
  const info = project ? projectDetails[project.id] : undefined;
  const meta = info ? [["Year", info.year], ["Team", info.team]].filter(([, value]) => value) : [];

  return (
    <Dialog open={Boolean(info)} onOpenChange={(open) => !open && onClose()}>
      {project && info && (
        <DialogContent className="max-w-2xl w-[calc(100%-1.5rem)] max-h-[88vh] flex flex-col gap-0 p-0 rounded-2xl sm:rounded-2xl overflow-hidden [&>button]:z-10 [&>button]:bg-background [&>button]:rounded-full [&>button]:p-2 [&>button]:opacity-100">
          <div className="overflow-y-auto">
            {project.screenshotUrl && (
              <img src={project.screenshotUrl} alt="" className="w-full h-44 sm:h-56 object-cover object-top" style={{ borderBottom: "1px solid var(--b2)" }} />
            )}

            <div className="p-6 sm:p-8 space-y-6">
              <header>
                <span
                  className="inline-block text-[11px] font-mono px-2.5 py-1 rounded-full mb-3"
                  style={{ color: "var(--ac-2)", background: "rgba(var(--ac-2-rgb),0.12)", border: "1px solid rgba(var(--ac-2-rgb),0.3)" }}
                >
                  {info.category}
                </span>
                <DialogTitle className="text-2xl font-extrabold leading-tight pr-8" style={{ color: "var(--t1)" }}>
                  {project.title}
                </DialogTitle>
                <DialogDescription className="mt-1 text-sm" style={{ color: "var(--t3)" }}>
                  {info.subtitle}
                </DialogDescription>
                {meta.length > 0 && (
                  <dl className="flex flex-wrap gap-x-6 gap-y-1 mt-4 py-3 text-sm" style={{ borderTop: "1px solid var(--b3)", borderBottom: "1px solid var(--b3)" }}>
                    {meta.map(([label, value]) => (
                      <div key={label} className="flex gap-2">
                        <dt style={{ color: "var(--t4)" }}>{label}</dt>
                        <dd className="font-mono" style={{ color: "var(--t1)" }}>{value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </header>

              <Block title="The problem">
                <p className="text-sm leading-relaxed" style={{ color: "var(--t2)" }}>{info.problem}</p>
              </Block>

              <Block title={info.team === "Solo" ? "What I built" : "What was built"}>
                <p className="text-sm leading-relaxed" style={{ color: "var(--t2)" }}>{info.built}</p>
              </Block>

              {info.architecture && (
                <Block title="How it works">
                  <ul className="space-y-1.5 list-disc pl-4 marker:text-violet-500">
                    {info.architecture.map((line) => (
                      <li key={line} className="text-sm leading-relaxed" style={{ color: "var(--t3)" }}>{line}</li>
                    ))}
                  </ul>
                </Block>
              )}

              {info.gallery && (
                <Block title="Inside the app">
                  <ul className="space-y-4">
                    {info.gallery.map((shot) => (
                      <li key={shot.src}>
                        <a href={shot.src} target="_blank" rel="noopener noreferrer" className="block rounded-xl overflow-hidden" style={{ border: "1px solid var(--b2)" }}>
                          <img src={shot.src} alt={shot.caption} loading="lazy" width={960} height={600} className="w-full h-auto" />
                        </a>
                        <p className="text-xs mt-1.5" style={{ color: "var(--t4)" }}>{shot.caption}</p>
                      </li>
                    ))}
                  </ul>
                </Block>
              )}

              {info.features && (
                <Block title="Features">
                  <ul className="grid sm:grid-cols-2 gap-2">
                    {info.features.map((feature) => (
                      <li key={feature} className="rounded-xl px-3 py-2 text-sm" style={{ background: "var(--s2)", border: "1px solid var(--b3)", color: "var(--t2)" }}>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </Block>
              )}

              <Block title="Stack">
                <ul className="flex flex-wrap gap-2">
                  {info.stack.map((tech) => (
                    <li key={tech} className="text-[11px] font-mono px-2.5 py-1 rounded-lg" style={{ border: "1px solid var(--b2)", color: "var(--t2)" }}>
                      {tech}
                    </li>
                  ))}
                </ul>
              </Block>

              {(project.demo || project.github) && (
                <div className="flex flex-wrap gap-3 pt-5" style={{ borderTop: "1px solid var(--b3)" }}>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white"
                      style={{ background: "linear-gradient(135deg, var(--ac-1), var(--ac-2))" }}
                    >
                      <ExternalLink aria-hidden="true" className="w-4 h-4" /> Live demo
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold"
                      style={{ background: "var(--s2)", border: "1px solid var(--b2)", color: "var(--t2)" }}
                    >
                      <SiGithub aria-hidden="true" className="w-4 h-4" /> Source
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </DialogContent>
      )}
    </Dialog>
  );
}
