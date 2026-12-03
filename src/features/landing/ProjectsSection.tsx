import { Container } from "@/components/Container";
import { ButtonLink } from "@/components/ui/Button";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { projectsContent } from "@/content/projects";

export function ProjectsSection() {
  return (
    <section
      id={projectsContent.id}
      aria-labelledby="projects-heading"
      className="scroll-mt-24 bg-paper py-20 sm:py-24 lg:py-32"
    >
      <Container className="flex flex-col gap-12 lg:gap-16">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-12">
          <h2
            id="projects-heading"
            className="max-w-[760px] font-display text-[2.5rem] leading-[1.05] font-normal tracking-[-0.015em] text-ink sm:text-[3.25rem] lg:text-[4rem]"
          >
            {projectsContent.heading}
          </h2>

          <ButtonLink
            href={projectsContent.cta.href}
            variant="ghost"
            showArrow
            className="shrink-0"
          >
            {projectsContent.cta.label}
          </ButtonLink>
        </div>

        <div className="flex flex-col gap-10 lg:gap-16">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-6">
            {projectsContent.featuredRow.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                size="featured"
              />
            ))}
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {projectsContent.secondaryRow.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                size="standard"
                className={
                  index === 2 ? "md:col-span-2 lg:col-span-1" : undefined
                }
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
